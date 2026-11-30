import type { Ref } from "react";

type LoginFieldProps = {
  id: string;
  label: string;
  type: "email" | "password";
  autoComplete: string;
  defaultValue?: string;
  minLength?: number;
  error: string | undefined;
  inputRef: Ref<HTMLInputElement>;
  onInput: () => void;
};

export function LoginField({
  id,
  label,
  type,
  autoComplete,
  defaultValue,
  minLength,
  error,
  inputRef,
  onInput,
}: LoginFieldProps) {
  const errorId = `${id}-error`;

  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <input
        type={type}
        id={id}
        name={id}
        autoComplete={autoComplete}
        aria-describedby={errorId}
        aria-invalid={error === undefined ? undefined : error !== ""}
        required
        minLength={minLength}
        defaultValue={defaultValue}
        ref={inputRef}
        onInput={onInput}
      />
      <p id={errorId} className="field-error" hidden={!error}>
        {error}
      </p>
    </div>
  );
}

export function SocialButtons({ onLogin }: { onLogin: () => void }) {
  return (
    <div className="social-buttons">
      <button type="button" onClick={onLogin}>
        Войти через VK
      </button>
      <button type="button" onClick={onLogin}>
        Войти через GitHub
      </button>
    </div>
  );
}
