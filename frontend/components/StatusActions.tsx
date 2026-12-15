"use client";

import { useState } from "react";
import { Button, Field } from "@/components/ui";
import { api, ApiError } from "@/lib/api";
import type { OrderDetails } from "@/lib/types";

type Apply = (action: () => Promise<OrderDetails>, notice: string) => Promise<void>;

const actionLabels = {
  startWork: "Передати в роботу",
  markReady: "Позначити готовим",
  issue: "Видати автомобіль",
} as const;

/** UC-04: дії, дозволені State Machine для поточного статусу; скасування — з обов'язковою причиною. */
export function StatusActions({ order, apply }: { order: OrderDetails; apply: Apply }) {
  const [cancelling, setCancelling] = useState(false);
  const [reason, setReason] = useState("");
  const [reasonError, setReasonError] = useState<string>();
  const routes = { startWork: "start-work", markReady: "mark-ready", issue: "issue" } as const;

  if (order.allowedActions.length === 0)
    return <p className="text-sm text-zinc-500">Замовлення у фінальному статусі — лише перегляд.</p>;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        {order.allowedActions
          .filter((a): a is keyof typeof routes => a !== "cancel")
          .map((a) => (
            <Button key={a} onClick={() => apply(() => api.post(`/api/orders/${order.id}/${routes[a]}`), `Виконано: ${actionLabels[a].toLowerCase()}.`)}>
              {actionLabels[a]}
            </Button>
          ))}
        {order.allowedActions.includes("cancel") && !cancelling && (
          <Button variant="danger" onClick={() => setCancelling(true)}>Скасувати замовлення</Button>
        )}
      </div>
      {cancelling && (
        <form
          className="flex flex-wrap items-end gap-2"
          onSubmit={async (e) => {
            e.preventDefault();
            setReasonError(undefined);
            try {
              await apply(() => api.post(`/api/orders/${order.id}/cancel`, { reason }), "Замовлення скасовано.");
            } catch (err) {
              if (err instanceof ApiError) setReasonError(err.fields.reason ?? err.message);
            }
          }}
        >
          <div className="min-w-72 flex-1">
            <Field label="Причина скасування *" value={reason} error={reasonError} onChange={(e) => setReason(e.target.value)} />
          </div>
          <Button type="submit" variant="danger">Підтвердити скасування</Button>
          <Button variant="secondary" onClick={() => setCancelling(false)}>Відміна</Button>
        </form>
      )}
    </div>
  );
}

