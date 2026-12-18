import type { ReactNode } from "react";

interface ConsentCheckboxProps {
  name: string;
  error?: string;
  children: ReactNode;
}

export function ConsentCheckbox({ name, error, children }: ConsentCheckboxProps) {
  return (
    <div>
      <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-input bg-white p-3.5 has-[:checked]:border-brand-orange has-[:checked]:bg-orange-50/50">
        <input
          type="checkbox"
          name={name}
          required
          className="mt-0.5 h-4 w-4 shrink-0 accent-[#FF6900]"
        />
        <span className="text-xs leading-relaxed text-foreground/80">{children}</span>
      </label>
      {error && (
        <p role="alert" className="mt-1 text-xs font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
