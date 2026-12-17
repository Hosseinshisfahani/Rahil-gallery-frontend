"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ModalShell } from "@/components/admin/ui/modal-shell";
import type { SMSTemplate, SMSTemplateInput } from "@/lib/api/sms";
import { useAdminT } from "../layout/admin-locale-provider";
import { MAX_TEMPLATE_CHARACTERS, personalizeBirthdayMessage, templateCharacterCount, validateBirthdayTemplate } from "./sms-birthday";

export function SmsBirthdayTemplateModal({ template, selected, busy, error, onClose, onSave }: {
  template: SMSTemplate | null;
  selected: boolean;
  busy: boolean;
  error: string | null;
  onClose: () => void;
  onSave: (id: string | null, input: SMSTemplateInput) => Promise<boolean>;
}) {
  const { t, dir } = useAdminT();
  const [message, setMessage] = useState(template?.message ?? "");
  const [enabled, setEnabled] = useState(template?.enabled ?? true);
  const [sample, setSample] = useState("");
  const [validation, setValidation] = useState<string | null>(null);
  const [confirmDisable, setConfirmDisable] = useState(false);
  const textarea = useRef<HTMLTextAreaElement>(null);
  const bt = (key: string) => t(`sms.birthday.${key}`);
  const count = templateCharacterCount(message);

  function insertName() {
    const start = textarea.current?.selectionStart ?? message.length;
    const end = textarea.current?.selectionEnd ?? start;
    setMessage(message.slice(0, start) + "{name}" + message.slice(end));
    setConfirmDisable(false);
    requestAnimationFrame(() => { textarea.current?.focus(); textarea.current?.setSelectionRange(start + 6, start + 6); });
  }

  async function submit() {
    const invalid = validateBirthdayTemplate(message);
    setValidation(invalid);
    if (invalid) return;
    if (selected && template?.enabled && !enabled && !confirmDisable) { setConfirmDisable(true); return; }
    if (await onSave(template?.id ?? null, { message, enabled })) onClose();
  }

  return (
    <ModalShell title={bt(template ? "editTemplate" : "createTemplate")} description={bt("placeholderHint")} onClose={busy ? () => {} : onClose} size="lg" footer={<>
      <Button variant="ghost" onClick={onClose} disabled={busy}>{t("common.cancel")}</Button>
      <Button onClick={() => void submit()} disabled={busy}>{busy ? t("common.saving") : bt(confirmDisable ? "confirmDisable" : "saveTemplate")}</Button>
    </>}>
      <div className="space-y-4" dir={dir}>
        <label className="flex min-h-11 items-center gap-3 text-sm text-ink">
          <input type="checkbox" checked={enabled} disabled={busy} onChange={e => { setEnabled(e.target.checked); setConfirmDisable(false); }} className="size-4 accent-primary" />
          {bt("templateEnabled")}
        </label>
        <label className="block space-y-2 text-sm font-medium text-ink">
          <span>{bt("message")}</span>
          <Textarea ref={textarea} value={message} dir="auto" disabled={busy} aria-invalid={!!validation || count > MAX_TEMPLATE_CHARACTERS} onChange={e => { setMessage(e.target.value); setValidation(null); setConfirmDisable(false); }} className="min-h-36" />
        </label>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button size="sm" variant="outline" disabled={busy} onClick={insertName}>{bt("insertName")}</Button>
          <p className={count > MAX_TEMPLATE_CHARACTERS ? "text-sm text-error" : "text-sm text-ink-muted"} aria-live="polite">{t("sms.birthday.characterCount", { count, max: MAX_TEMPLATE_CHARACTERS })}</p>
        </div>
        <label className="block space-y-2 text-sm font-medium text-ink">
          <span>{bt("sampleName")}</span>
          <Input value={sample} onChange={e => setSample(e.target.value)} disabled={busy} dir="auto" />
        </label>
        <div className="rounded-[var(--radius-md)] border border-border bg-surface-elevated p-4">
          <p className="mb-2 text-sm font-medium text-ink">{bt("preview")}</p>
          <p dir="auto" className="whitespace-pre-wrap break-words text-sm text-ink">{personalizeBirthdayMessage(message, sample)}</p>
          <p className="mt-3 text-xs text-ink-muted">{bt("previewHint")}</p>
        </div>
        {confirmDisable && <p role="alert" className="text-sm text-warning">{bt("selectedWarning")}</p>}
        {(validation || error) && <p role="alert" className="text-sm text-error">{bt(validation ?? error!)}</p>}
      </div>
    </ModalShell>
  );
}
