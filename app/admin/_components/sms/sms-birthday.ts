import { ApiError } from "@/lib/api/types";
import type { SMSAutomation, SMSAutomationSettingsInput } from "@/lib/api/sms/types";

export type BirthdaySettings = Required<SMSAutomationSettingsInput>;
export const MAX_TEMPLATE_CHARACTERS = 900;

export function birthdaySettings(automation: SMSAutomation): BirthdaySettings {
  return {
    enabled: automation.enabled, sender: automation.sender, sendTime: automation.sendTime,
    selectedTemplateId: automation.selectedTemplateId,
  };
}

export function hasEnabledTemplate(automation: SMSAutomation, id: string | null | undefined): boolean {
  return automation.templates.some(template => template.id === id && template.automationId === automation.id && template.enabled);
}

export function settingsAreDirty(draft: BirthdaySettings, saved: SMSAutomation): boolean {
  const previous = birthdaySettings(saved);
  return (Object.keys(previous) as (keyof BirthdaySettings)[]).some(key => draft[key] !== previous[key]);
}

export function mergeBirthdaySettings(draft: BirthdaySettings, previous: SMSAutomation, next: SMSAutomation): BirthdaySettings {
  const old = birthdaySettings(previous);
  return {
    enabled: draft.enabled === old.enabled ? next.enabled : draft.enabled,
    sender: draft.sender === old.sender ? next.sender : draft.sender,
    sendTime: draft.sendTime === old.sendTime ? next.sendTime : draft.sendTime,
    selectedTemplateId: draft.selectedTemplateId === old.selectedTemplateId
      ? next.selectedTemplateId
      : next.templates.some(t => t.id === draft.selectedTemplateId) ? draft.selectedTemplateId : null,
  };
}

export function validateBirthdaySettings(draft: BirthdaySettings, saved: SMSAutomation): string | null {
  if (!/^[0-9]{1,20}$/.test(draft.sender)) return "senderInvalid";
  if (!/^(?:[01][0-9]|2[0-3]):[0-5][0-9]$/.test(draft.sendTime)) return "timeInvalid";
  if (draft.enabled && !hasEnabledTemplate(saved, draft.selectedTemplateId)) return "selectionRequired";
  return null;
}

export function templateCharacterCount(message: string): number {
  return [...message.trim()].length;
}

export function validateBirthdayTemplate(message: string): string | null {
  const count = templateCharacterCount(message);
  return count < 1 || count > MAX_TEMPLATE_CHARACTERS || message.includes("\0") ? "messageInvalid" : null;
}

export function personalizeBirthdayMessage(message: string, name: string): string {
  return message.replaceAll("{name}", () => name.trim() || "مشتری");
}

export function normalizeBirthdayPhone(phone: string): string {
  const digits = phone.trim().replace(/[۰-۹٠-٩]/g, digit => {
    const code = digit.charCodeAt(0);
    return String(code >= 0x6f0 ? code - 0x6f0 : code - 0x660);
  });
  if (/^(?:\+98|0098|98)9[0-9]{9}$/.test(digits)) return `0${digits.slice(-10)}`;
  return digits;
}

export function birthdayErrorKey(error: unknown, test = false): string {
  if (error instanceof ApiError) {
    if (error.code.toLowerCase() === "sms_disabled") return "smsDisabled";
    if (error.status === 401) return "unauthorized";
    if (error.status === 403) return "forbidden";
    if (error.status === 404) return "notFound";
    if (error.status === 400) return "badRequest";
    if (error.status === 502 || error.status === 503) return test ? "testUnconfirmed" : "unavailable";
  }
  return test ? "testUnconfirmed" : "requestFailed";
}
