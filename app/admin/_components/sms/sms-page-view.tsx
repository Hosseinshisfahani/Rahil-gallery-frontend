"use client";

import { useEffect, useId, useState, type KeyboardEvent } from "react";
import { getCurrentUser } from "@/lib/api/auth";
import { Button } from "@/components/ui/button";
import { useAdminT } from "../layout/admin-locale-provider";
import { SmsReportsView } from "./sms-reports";
import { SmsBirthdayView } from "./sms-birthday-view";

export function SmsPageView() {
  const { t, dir } = useAdminT();
  const [role, setRole] = useState<string | null>(null);
  const [roleError, setRoleError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [tab, setTab] = useState("reports");
  const [birthdayVisited, setBirthdayVisited] = useState(false);
  const id = useId();

  useEffect(() => {
    let active = true;
    getCurrentUser().then(user => {
      if (active) { setRole(user.role); setRoleError(false); }
    }).catch(() => { if (active) setRoleError(true); });
    return () => { active = false; };
  }, [attempt]);

  function chooseTab(next: string) {
    setTab(next);
    if (next === "birthday") setBirthdayVisited(true);
  }

  function handleTabKey(event: KeyboardEvent<HTMLButtonElement>, current: number) {
    const tabs = ["reports", "birthday"];
    let next: number;
    if (event.key === "Home") next = 0;
    else if (event.key === "End") next = 1;
    else if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      const direction = (event.key === "ArrowRight" ? 1 : -1) * (dir === "rtl" ? -1 : 1);
      next = (current + direction + 2) % 2;
    } else return;
    event.preventDefault();
    chooseTab(tabs[next]);
    document.getElementById(`${id}-${tabs[next]}-tab`)?.focus();
  }

  return <div className="space-y-5">
    {roleError && <div role="alert" className="flex flex-wrap items-center gap-3 text-sm text-error"><p>{t("sms.birthday.roleError")}</p><Button variant="outline" size="sm" onClick={() => setAttempt(value => value + 1)}>{t("common.retry")}</Button></div>}
    {!role && !roleError && <p role="status" className="text-sm text-ink-muted">{t("sms.birthday.permissionLoading")}</p>}
    {role === "admin" && <div role="tablist" aria-label={t("sms.birthday.tabsLabel")} className="flex flex-wrap gap-2 border-b border-border pb-3">
      {["reports", "birthday"].map((value, index) => <Button key={value} id={`${id}-${value}-tab`} role="tab" type="button" aria-selected={tab === value} aria-controls={`${id}-${value}-panel`} tabIndex={tab === value ? 0 : -1} variant={tab === value ? "default" : "outline"} className="h-auto min-h-11 whitespace-normal text-center" onClick={() => chooseTab(value)} onKeyDown={e => handleTabKey(e, index)}>{t(`sms.birthday.${value === "reports" ? "reportsTab" : "birthdayTab"}`)}</Button>)}
    </div>}
    <div id={`${id}-reports-panel`} role={role === "admin" ? "tabpanel" : undefined} aria-labelledby={role === "admin" ? `${id}-reports-tab` : undefined} hidden={role === "admin" && tab !== "reports"}>
      <SmsReportsView />
    </div>
    {role === "admin" && <div id={`${id}-birthday-panel`} role="tabpanel" aria-labelledby={`${id}-birthday-tab`} hidden={tab !== "birthday"}>{birthdayVisited && <SmsBirthdayView />}</div>}
  </div>;
}
