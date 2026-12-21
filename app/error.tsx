"use client";

import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="space-y-4 py-20 text-center">
      <h1 className="text-2xl font-black">مشکلی پیش اومد</h1>
      <Button onClick={reset}>دوباره تلاش کن</Button>
    </div>
  );
}
