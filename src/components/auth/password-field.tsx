"use client";

import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

interface Props {
  value: string;
  onChange: (value: string) => void;
  autoComplete: "current-password" | "new-password";
  error?: string | null;
}

export function PasswordField({ value, onChange, autoComplete, error }: Props) {
  const [shown, setShown] = useState(false);
  return (
    <div>
      <label htmlFor="password" className="font-semibold">Password</label>
      <div className="relative mt-1.5">
        <input
          id="password"
          name="password"
          type={shown ? "text" : "password"}
          autoComplete={autoComplete}
          required
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "password-error" : undefined}
          className="field h-12 pr-12!"
        />
        <button
          type="button"
          onClick={() => setShown(!shown)}
          aria-label={shown ? "Hide password" : "Show password"}
          className="absolute inset-y-0 right-0 grid w-12 place-items-center text-muted"
        >
          {shown ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      </div>
      {error && <p id="password-error" role="alert" className="mt-1.5 font-medium text-[var(--bad)]">{error}</p>}
    </div>
  );
}
