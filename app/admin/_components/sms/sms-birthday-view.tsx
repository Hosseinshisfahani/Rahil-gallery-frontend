"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { DashboardCard, DashboardCardHeader, DashboardCardTitle, DashboardCardDescription } from "@/components/admin/ui/dashboard-card";
import { ModalShell } from "@/components/admin/ui/modal-shell";
import type { SMSTemplate } from "@/lib/api/sms";
import { useAdminT } from "../layout/admin-locale-provider";
import { hasEnabledTemplate, personalizeBirthdayMessage } from "./sms-birthday";
import { useSMSBirthday } from "./use-sms-birthday";
import { SmsBirthdayTemplateModal } from "./sms-birthday-template-modal";

export function SmsBirthdayView() {
  const { t, dir } = useAdminT();
  const bt = (key: string) => t(`sms.birthday.${key}`);
  const birthday = useSMSBirthday();
  const { data, loading, busy, error, success, dirty, testResult, needsSync } = birthday;
  const [editor, setEditor] = useState<{ template: SMSTemplate | null } | null>(null);
  const [confirmation, setConfirmation] = useState<{ template: SMSTemplate; action: "delete" | "disable" } | null>(null);
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const id = useId();
  const blocked = !!busy || loading || needsSync || error === "forbidden" || error === "unauthorized";
  const selected = (template: SMSTemplate) => template.id === data?.saved.selectedTemplateId || template.id === data?.draft.selectedTemplateId;

  if (!data) return <div className="space-y-4" aria-busy={loading}>
    {loading ? <Skeleton className="h-72 w-full" /> : <>
      <p role="alert" className="text-sm text-error">{bt(error ?? "requestFailed")}</p>
      <Button variant="outline" onClick={() => void birthday.reload()}>{bt("reload")}</Button>
    </>}
  </div>;

  const { saved, draft } = data;
  const validSelection = hasEnabledTemplate(saved, draft.selectedTemplateId);
  const previewTemplate = saved.templates.find(template => template.id === draft.selectedTemplateId);

  async function confirmAction() {
    if (!confirmation) return;
    const { template, action } = confirmation;
    const done = action === "delete" ? await birthday.removeTemplate(template.id) : await birthday.saveTemplate(template.id, { message: template.message, enabled: false });
    if (done) setConfirmation(null);
  }

  return <div className="space-y-6" dir={dir} aria-busy={!!busy || loading}>
    {error && <div role="alert" className="space-y-3 rounded-[var(--radius-md)] border border-error/30 bg-error-muted p-4 text-sm text-error">
      <p>{bt(error)}</p>
      <Button variant="outline" size="sm" disabled={!!busy || loading} onClick={() => void birthday.reload()}>{bt("reload")}</Button>
    </div>}
    {success && <p role="status" className="text-sm text-success">{bt(success)}</p>}

    <DashboardCard>
      <DashboardCardHeader className="flex-wrap">
        <div className="space-y-1"><DashboardCardTitle>{bt("settingsTitle")}</DashboardCardTitle><DashboardCardDescription>{bt("settingsDescription")}</DashboardCardDescription></div>
        {saved.enabled && <Button variant="destructive" disabled={!!busy || loading} onClick={() => void birthday.disableAutomation()}>{bt("stopAutomation")}</Button>}
      </DashboardCardHeader>
      <form className="space-y-5" noValidate onSubmit={e => { e.preventDefault(); void birthday.saveSettings(); }}>
        <label className="flex min-h-11 items-center gap-3 text-sm font-medium text-ink">
          <input type="checkbox" role="switch" aria-checked={draft.enabled} checked={draft.enabled} disabled={blocked || (!draft.enabled && !validSelection)} onChange={e => birthday.updateDraft({ enabled: e.target.checked })} className="size-4 accent-primary" />
          {bt("enabled")}
        </label>
        <p className="text-sm text-ink-muted">{bt("enabledHint")}</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block space-y-2 text-sm font-medium text-ink"><span>{bt("sender")}</span><Input value={draft.sender} disabled={blocked} dir="ltr" inputMode="numeric" onChange={e => birthday.updateDraft({ sender: e.target.value })} /></label>
          <label className="block space-y-2 text-sm font-medium text-ink"><span>{bt("sendTime")}</span><Input value={draft.sendTime} disabled={blocked} dir="ltr" type="text" inputMode="numeric" aria-describedby={`${id}-timezone`} onChange={e => birthday.updateDraft({ sendTime: e.target.value })} /><span id={`${id}-timezone`} className="block text-xs font-normal text-ink-muted">{bt("timezoneHint")}</span></label>
        </div>
        {!validSelection && <p role="status" className="text-sm text-warning">{bt(saved.selectedTemplateId || draft.selectedTemplateId ? "selectionInvalid" : "noSelection")}</p>}
        <div className="flex flex-wrap items-center gap-3">
          <Button type="submit" disabled={blocked || !dirty}>{busy === "settings" ? t("common.saving") : bt("saveSettings")}</Button>
          {dirty && <p className="text-sm text-ink-muted">{bt("unsaved")}</p>}
        </div>
      </form>
    </DashboardCard>

    <DashboardCard>
      <DashboardCardHeader className="flex-wrap"><div className="space-y-1"><DashboardCardTitle>{bt("templatesTitle")}</DashboardCardTitle><DashboardCardDescription>{bt("templatesDescription")}</DashboardCardDescription></div><Button disabled={blocked} onClick={() => { birthday.clearMessages(); setEditor({ template: null }); }}>{bt("createTemplate")}</Button></DashboardCardHeader>
      {saved.templates.length === 0 ? <p className="py-8 text-center text-sm text-ink-muted">{bt("emptyTemplates")}</p> : <fieldset disabled={blocked} className="space-y-3">
        <legend className="mb-3 text-sm font-medium text-ink">{bt("selectedTemplate")}</legend>
        {saved.templates.map((template, index) => <article key={template.id} className="min-w-0 space-y-3 rounded-[var(--radius-md)] border border-border bg-surface p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="flex min-h-11 items-center gap-3 text-sm font-medium text-ink">
              <input type="radio" name={`${id}-template`} checked={draft.selectedTemplateId === template.id} disabled={blocked || !template.enabled} onChange={() => birthday.updateDraft({ selectedTemplateId: template.id })} className="size-4 accent-primary" />
              {t("sms.birthday.templateNumber", { number: index + 1 })}
            </label>
            <div className="flex flex-wrap gap-2 text-xs text-ink-muted"><span>{bt(template.enabled ? "enabledStatus" : "disabledStatus")}</span>{draft.selectedTemplateId === template.id && <span className="text-primary">{bt("selected")}</span>}</div>
          </div>
          <p dir="auto" className="whitespace-pre-wrap break-words text-sm text-ink">{template.message}</p>
          <div className="flex flex-wrap gap-2">
            <Button size="sm" variant="outline" onClick={() => { birthday.clearMessages(); setEditor({ template }); }}>{bt("editTemplate")}</Button>
            <Button size="sm" variant="outline" onClick={() => {
              birthday.clearMessages();
              if (template.enabled && selected(template)) setConfirmation({ template, action: "disable" });
              else void birthday.saveTemplate(template.id, { message: template.message, enabled: !template.enabled });
            }}>{bt(template.enabled ? "disableTemplate" : "enableTemplate")}</Button>
            <Button size="sm" variant="destructive" onClick={() => { birthday.clearMessages(); setConfirmation({ template, action: "delete" }); }}>{bt("deleteTemplate")}</Button>
          </div>
        </article>)}
      </fieldset>}
    </DashboardCard>

    <DashboardCard>
      <DashboardCardHeader><div className="space-y-1"><DashboardCardTitle>{bt("testTitle")}</DashboardCardTitle><DashboardCardDescription>{bt("testDescription")}</DashboardCardDescription></div></DashboardCardHeader>
      <form className="space-y-4" noValidate onSubmit={e => { e.preventDefault(); void birthday.sendTest(phone, name); }}>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block space-y-2 text-sm font-medium text-ink"><span>{bt("phone")}</span><Input type="tel" dir="ltr" value={phone} disabled={blocked} onChange={e => setPhone(e.target.value)} /></label>
          <label className="block space-y-2 text-sm font-medium text-ink"><span>{bt("name")}</span><Input dir="auto" value={name} disabled={blocked} onChange={e => setName(e.target.value)} /></label>
        </div>
        {previewTemplate && <div className="space-y-2 rounded-[var(--radius-md)] bg-surface-elevated p-4"><p className="text-sm font-medium text-ink">{bt("preview")}</p><p dir="auto" className="whitespace-pre-wrap break-words text-sm text-ink">{personalizeBirthdayMessage(previewTemplate.message, name)}</p><p className="text-xs text-ink-muted">{bt("previewHint")}</p></div>}
        {dirty && <p role="status" className="text-sm text-warning">{bt("saveBeforeTest")}</p>}
        <Button type="submit" disabled={blocked || dirty || !hasEnabledTemplate(saved, saved.selectedTemplateId)}>{bt(busy === "test" ? "sending" : "sendTest")}</Button>
        {testResult && <div role="status" className="space-y-2 text-sm text-success"><p>{bt("accepted")}</p><p dir="auto">{t("sms.birthday.messageId", { value: testResult.messageId })}</p><p>{t("sms.birthday.providerStatus", { value: testResult.providerStatus })}</p></div>}
      </form>
    </DashboardCard>

    {editor && <SmsBirthdayTemplateModal template={editor.template} selected={editor.template ? selected(editor.template) : false} busy={!!busy} error={error} onClose={() => setEditor(null)} onSave={birthday.saveTemplate} />}
    {confirmation && <ModalShell title={bt(confirmation.action === "delete" ? "deleteTitle" : "disableTitle")} description={confirmation.action === "delete" ? bt("deleteDescription") : undefined} onClose={busy ? () => {} : () => setConfirmation(null)} footer={<><Button variant="ghost" disabled={!!busy} onClick={() => setConfirmation(null)}>{t("common.cancel")}</Button><Button variant="destructive" disabled={!!busy} onClick={() => void confirmAction()}>{busy ? t("common.pleaseWait") : bt(confirmation.action === "delete" ? "deleteTemplate" : "confirmDisable")}</Button></>}>
      {selected(confirmation.template) && <p className="text-sm text-warning">{bt("selectedWarning")}</p>}
      <p dir="auto" className="mt-3 whitespace-pre-wrap break-words text-sm text-ink">{confirmation.template.message}</p>
      {error && <p role="alert" className="mt-3 text-sm text-error">{bt(error)}</p>}
    </ModalShell>}
  </div>;
}
