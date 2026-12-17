export type SMSJobStatus = "pending" | "running" | "completed" | "failed" | string;

export interface SMSJob {
  id: string;
  status: SMSJobStatus;
  message: string;
  matched: number;
  skippedInvalidPhone: number;
  sent: number;
  failed: number;
  batches: number;
  sellerNote: string | null;
  lastError: string | null;
  createdAt: string;
  updatedAt: string;
  completedAt: string | null;
}

export interface SMSJobListResult {
  items: SMSJob[];
  page: number;
  perPage: number;
  total: number;
  totalPages: number;
}

export interface SMSAutomation {
  id: string;
  eventType: string;
  enabled: boolean;
  sender: string;
  sendTime: string;
  selectedTemplateId: string | null;
  createdAt: string;
  updatedAt: string;
  updatedBy: string | null;
  templates: SMSTemplate[];
}

export interface SMSTemplate {
  id: string;
  automationId: string;
  message: string;
  enabled: boolean;
  createdAt: string;
  updatedAt: string;
  updatedBy: string | null;
}

export interface SMSAutomationSettingsInput {
  enabled: boolean;
  sender: string;
  sendTime: string;
  selectedTemplateId?: string | null;
}

export interface SMSTemplateInput {
  message: string;
  enabled: boolean;
}

export interface SMSBirthdayTestInput {
  phone: string;
  name: string;
}

export interface SMSBirthdayTestResult {
  accepted: boolean;
  messageId: string;
  providerStatus: number;
}
