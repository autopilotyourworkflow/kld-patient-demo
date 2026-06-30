"use client";

import { useState } from "react";
import { Check, Dumbbell, Pill, CalendarClock, type LucideIcon } from "lucide-react";
import { recoveryTasks, type RecoveryTask } from "@/lib/data";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const kindIcon: Record<RecoveryTask["kind"], LucideIcon> = {
  exercise: Dumbbell,
  medication: Pill,
  checkup: CalendarClock,
};

export function RecoveryPlan() {
  const { t } = useLang();
  const [done, setDone] = useState<Record<string, boolean>>(
    Object.fromEntries(recoveryTasks.map((task) => [task.id, task.done])),
  );

  const completed = Object.values(done).filter(Boolean).length;
  const pct = Math.round((completed / recoveryTasks.length) * 100);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-ink-900">{t("แผนฟื้นฟูวันนี้", "Today's recovery plan")}</h3>
          <p className="text-sm text-ink-500">
            {t(`ทำแล้ว ${completed} จาก ${recoveryTasks.length}`, `${completed} of ${recoveryTasks.length} done`)}
          </p>
        </div>
        <span className="text-2xl font-extrabold text-brand-600">{pct}%</span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-ink-100">
        <div
          className="h-full rounded-full bg-brand-500 transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>

      <ul className="flex flex-col gap-2">
        {recoveryTasks.map((task) => {
          const Icon = kindIcon[task.kind];
          const isDone = done[task.id];
          return (
            <li key={task.id}>
              <button
                type="button"
                onClick={() => setDone((d) => ({ ...d, [task.id]: !d[task.id] }))}
                className={cn(
                  "flex w-full items-center gap-3 rounded-2xl border p-3 text-left transition-all",
                  isDone ? "border-brand-100 bg-brand-50/50" : "border-ink-100 bg-white hover:border-brand-200",
                )}
              >
                <span
                  className={cn(
                    "grid size-6 shrink-0 place-items-center rounded-md border-2 transition-colors",
                    isDone ? "border-brand-600 bg-brand-600 text-white" : "border-ink-300 text-transparent",
                  )}
                >
                  <Check className="size-4" strokeWidth={3} />
                </span>
                <Icon className={cn("size-4 shrink-0", isDone ? "text-brand-500" : "text-ink-400")} />
                <span className="flex flex-1 flex-col">
                  <span
                    className={cn(
                      "font-semibold text-ink-900",
                      isDone && "text-ink-400 line-through",
                    )}
                  >
                    {t(task.titleTh, task.titleEn)}
                  </span>
                  <span className="text-xs text-ink-400">{t(task.metaTh, task.metaEn)}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
