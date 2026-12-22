"use client";

import { useState } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import { Input } from "@/components/ui/input";

type Props = Omit<React.ComponentProps<"input">, "type" | "dir">;

export function PasswordInput(props: Props) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <Lock className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        {...props}
        type={visible ? "text" : "password"}
        dir="ltr"
        className="h-11 px-10"
      />
      <button
        type="button"
        onClick={() => setVisible(!visible)}
        aria-label={visible ? "پنهان کردن رمز" : "نمایش رمز"}
        className="absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground hover:text-foreground"
      >
        {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
      </button>
    </div>
  );
}
