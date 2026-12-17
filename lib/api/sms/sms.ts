import { apiRequest } from "../client";
import type {
  SMSJob, SMSJobListResult, SMSAutomation, SMSAutomationSettingsInput,
  SMSTemplate, SMSTemplateInput, SMSBirthdayTestInput, SMSBirthdayTestResult,
} from "./types";

const SMS_JOBS_PATH = "/admin/sms/jobs";
const BIRTHDAY_PATH = "/admin/sms/automations/birthday";

export async function getBirthdaySMSAutomation(signal?: AbortSignal): Promise<SMSAutomation> {
  const res = await apiRequest<{ success: true; data: SMSAutomation }>(BIRTHDAY_PATH, { signal });
  return res.data;
}

export async function updateBirthdaySMSAutomation(input: SMSAutomationSettingsInput): Promise<SMSAutomation> {
  const res = await apiRequest<{ success: true; data: SMSAutomation }>(BIRTHDAY_PATH, { method: "PUT", body: input });
  return res.data;
}

export async function createBirthdaySMSTemplate(input: SMSTemplateInput): Promise<SMSTemplate> {
  const res = await apiRequest<{ success: true; data: SMSTemplate }>(`${BIRTHDAY_PATH}/templates`, { method: "POST", body: input, retryOnUnauthorized: false });
  return res.data;
}

export async function updateBirthdaySMSTemplate(id: string, input: SMSTemplateInput): Promise<SMSTemplate> {
  const res = await apiRequest<{ success: true; data: SMSTemplate }>(`${BIRTHDAY_PATH}/templates/${encodeURIComponent(id)}`, { method: "PUT", body: input });
  return res.data;
}

export async function deleteBirthdaySMSTemplate(id: string): Promise<void> {
  await apiRequest(`${BIRTHDAY_PATH}/templates/${encodeURIComponent(id)}`, { method: "DELETE" });
}

export async function sendBirthdaySMSTest(input: SMSBirthdayTestInput): Promise<SMSBirthdayTestResult> {
  const res = await apiRequest<{ success: true; data: SMSBirthdayTestResult }>(`${BIRTHDAY_PATH}/test`, {
    method: "POST", body: input, retryOnUnauthorized: false,
  });
  return res.data;
}

export async function listSMSJobs(
  options: {
    page?: number;
    perPage?: number;
    signal?: AbortSignal;
  } = {},
): Promise<SMSJobListResult> {
  const { page = 1, perPage = 20, signal } = options;
  const res = await apiRequest<{ success: boolean; data: SMSJobListResult }>(
    SMS_JOBS_PATH,
    { params: { page, perPage }, signal },
  );
  return res.data;
}

export async function updateSMSJobNote(
  id: string,
  sellerNote: string,
): Promise<SMSJob> {
  const res = await apiRequest<{ success: boolean; data: SMSJob }>(
    `${SMS_JOBS_PATH}/${id}`,
    { method: "PATCH", body: { sellerNote } },
  );
  return res.data;
}
