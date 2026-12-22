export function PasswordStrength({ password }: { password: string }) {
  if (!password) return null;

  const score = [
    password.length >= 8,
    password.length >= 12,
    /[A-Za-z]/.test(password) && /\d/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ].filter(Boolean).length;

  const level = score <= 1 ? 0 : score === 2 ? 1 : 2;
  const labels = ["ضعیف", "متوسط", "قوی"];
  const colors = ["bg-destructive", "bg-highlight", "bg-green-500"];

  return (
    <div className="space-y-1.5" aria-live="polite">
      <div className="flex gap-1">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={`h-1.5 flex-1 rounded-full ${i <= level ? colors[level] : "bg-muted"}`}
          />
        ))}
      </div>
      <p className="text-xs text-muted-foreground">قدرت رمز: {labels[level]}</p>
    </div>
  );
}
