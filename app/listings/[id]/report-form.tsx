"use client";

import { useActionState } from "react";
import { reportListing } from "./report-actions";
import { Button } from "@/components/ui/button";

export function ReportForm({ id }: { id: number }) {
  const [message, action, pending] = useActionState(
    reportListing.bind(null, id),
    "",
  );

  return (
    <details className="text-sm">
      <summary className="cursor-pointer text-muted-foreground">
        گزارش این آگهی
      </summary>
      <form action={action} className="mt-3 flex flex-wrap gap-2">
        <select
          name="reason"
          aria-label="دلیل گزارش"
          className="h-9 rounded-lg border border-input bg-card px-3"
        >
          <option>کلاهبرداری</option>
          <option>محتوای نامناسب</option>
          <option>اطلاعات نادرست</option>
        </select>
        <Button type="submit" variant="destructive" disabled={pending}>
          ارسال گزارش
        </Button>
      </form>
      {message && (
        <p role="status" className="mt-2">
          {message}
        </p>
      )}
    </details>
  );
}
