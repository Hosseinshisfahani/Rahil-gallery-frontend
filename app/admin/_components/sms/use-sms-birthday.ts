"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  getBirthdaySMSAutomation, updateBirthdaySMSAutomation, createBirthdaySMSTemplate,
  updateBirthdaySMSTemplate, deleteBirthdaySMSTemplate, sendBirthdaySMSTest,
  type SMSAutomation, type SMSTemplateInput, type SMSBirthdayTestResult,
} from "@/lib/api/sms";
import {
  birthdayErrorKey, birthdaySettings, hasEnabledTemplate, mergeBirthdaySettings,
  normalizeBirthdayPhone, settingsAreDirty, validateBirthdaySettings,
  validateBirthdayTemplate, type BirthdaySettings,
} from "./sms-birthday";

type BirthdayData = { saved: SMSAutomation; draft: BirthdaySettings };

export function useSMSBirthday() {
  const [data, setData] = useState<BirthdayData | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [needsSync, setNeedsSync] = useState(false);
  const [testResult, setTestResult] = useState<SMSBirthdayTestResult | null>(null);
  const locked = useRef(false);
  const alive = useRef(true);

  const apply = useCallback((saved: SMSAutomation, reset = false) => {
    if (!alive.current) return;
    setData(current => ({
      saved,
      draft: !current || reset ? birthdaySettings(saved) : mergeBirthdaySettings(current.draft, current.saved, saved),
    }));
  }, []);

  const fetchData = useCallback(async (signal?: AbortSignal) => {
    try {
      const saved = await getBirthdaySMSAutomation(signal);
      if (signal?.aborted || !alive.current) return;
      apply(saved);
      setNeedsSync(false);
    } catch (err) {
      if (!signal?.aborted && alive.current) setError(birthdayErrorKey(err));
    } finally {
      if (!signal?.aborted && alive.current) setLoading(false);
    }
  }, [apply]);

  useEffect(() => {
    alive.current = true;
    const controller = new AbortController();
    getBirthdaySMSAutomation(controller.signal).then(saved => {
      if (controller.signal.aborted || !alive.current) return;
      apply(saved);
      setLoading(false);
    }).catch(err => {
      if (controller.signal.aborted || !alive.current) return;
      setError(birthdayErrorKey(err));
      setLoading(false);
    });
    return () => { alive.current = false; controller.abort(); };
  }, [apply]);

  function reload() {
    if (locked.current) return;
    setLoading(true);
    setError(null);
    return fetchData();
  }

  function clearMessages() {
    setError(null);
    setSuccess(null);
  }

  function updateDraft(patch: Partial<BirthdaySettings>) {
    if (locked.current || loading) return;
    setData(current => current ? { ...current, draft: { ...current.draft, ...patch } } : current);
    setSuccess(null);
    setTestResult(null);
  }

  async function run(operation: string, action: () => Promise<void>, test = false): Promise<boolean> {
    if (locked.current || loading) return false;
    locked.current = true;
    setBusy(operation);
    setError(null);
    setSuccess(null);
    setTestResult(null);
    try {
      await action();
      return true;
    } catch (err) {
      if (alive.current) setError(birthdayErrorKey(err, test));
      return false;
    } finally {
      locked.current = false;
      if (alive.current) setBusy(null);
    }
  }

  async function saveSettings(): Promise<boolean> {
    if (!data || needsSync) return false;
    const invalid = validateBirthdaySettings(data.draft, data.saved);
    if (invalid) { setError(invalid); return false; }
    return run("settings", async () => {
      const { enabled, sender, sendTime, selectedTemplateId } = data!.draft;
      const saved = await updateBirthdaySMSAutomation({
        enabled, sender, sendTime,
        ...(hasEnabledTemplate(data!.saved, selectedTemplateId) ? { selectedTemplateId } : {}),
      });
      apply(saved, true);
      if (alive.current) setSuccess("settingsSaved");
    });
  }

  // Use saved valid fields so an unfinished sender/time edit can never block stopping automation.
  async function disableAutomation(): Promise<boolean> {
    if (!data) return false;
    return run("disable", async () => {
      const saved = await updateBirthdaySMSAutomation({ enabled: false, sender: data.saved.sender, sendTime: data.saved.sendTime });
      apply(saved);
      if (alive.current) {
        setData(current => current ? { ...current, draft: { ...current.draft, enabled: false } } : current);
        setSuccess("automationDisabled");
      }
    });
  }

  async function mutateTemplate(action: () => Promise<SMSAutomation>): Promise<boolean> {
    if (needsSync) return false;
    return run("template", async () => {
      const fallback = await action();
      apply(fallback);
      // Template writes return a template (deletes return its ID), so fetch the authoritative automation.
      try {
        apply(await getBirthdaySMSAutomation());
        if (alive.current) setSuccess("templateSaved");
      } catch {
        if (alive.current) { setNeedsSync(true); setError("refreshFailed"); }
      }
    });
  }

  async function saveTemplate(id: string | null, input: SMSTemplateInput): Promise<boolean> {
    if (!data) return false;
    const invalid = validateBirthdayTemplate(input.message);
    if (invalid) { setError(invalid); return false; }
    return mutateTemplate(async () => {
      // Do not alter authored text; the backend performs its documented outer trim.
      const template = id ? await updateBirthdaySMSTemplate(id, input) : await createBirthdaySMSTemplate(input);
      return { ...data.saved, templates: id ? data.saved.templates.map(t => t.id === id ? template : t) : [...data.saved.templates, template] };
    });
  }

  async function removeTemplate(id: string): Promise<boolean> {
    if (!data) return false;
    return mutateTemplate(async () => {
      await deleteBirthdaySMSTemplate(id);
      return { ...data.saved, selectedTemplateId: data.saved.selectedTemplateId === id ? null : data.saved.selectedTemplateId, templates: data.saved.templates.filter(t => t.id !== id) };
    });
  }

  async function sendTest(phone: string, name: string): Promise<boolean> {
    if (!data || needsSync) return false;
    if (settingsAreDirty(data.draft, data.saved)) { setError("saveBeforeTest"); return false; }
    if (!hasEnabledTemplate(data.saved, data.saved.selectedTemplateId)) { setError("selectionRequired"); return false; }
    const normalized = normalizeBirthdayPhone(phone);
    if (!/^09[0-9]{9}$/.test(normalized)) { setError("phoneInvalid"); return false; }
    return run("test", async () => {
      const result = await sendBirthdaySMSTest({ phone: normalized, name });
      if (alive.current) {
        if (result.accepted === true) setTestResult(result);
        else setError("testUnconfirmed");
      }
    }, true);
  }

  return {
    data, loading, busy, error, success, needsSync, testResult,
    dirty: data ? settingsAreDirty(data.draft, data.saved) : false,
    reload, clearMessages, updateDraft, saveSettings, disableAutomation, saveTemplate, removeTemplate, sendTest,
  };
}
