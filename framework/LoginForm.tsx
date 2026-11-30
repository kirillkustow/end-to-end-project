import { useRef, useState, type ChangeEvent, type SyntheticEvent } from "react";
import { flushSync } from "react-dom";
import { LoginField, SocialButtons } from "./FormControls";
import {
  demoLogin,
  getEmailError,
  getPasswordError,
  matchesDemoLogin,
  type LoginData,
} from "./login";

type StatusKind = "info" | "success" | "error";
type FormStatus = { message: string; kind: StatusKind };
type FieldErrors = { email?: string; password?: string };

const savedEmailKey = "login-session-email";

function readSavedEmail(): string {
  try {
    const email = localStorage.getItem(savedEmailKey);
    return email === demoLogin.email ? email : "";
  } catch {
    return "";
  }
}

function updateSavedEmail(email: string): boolean {
  try {
    if (email) {
      localStorage.setItem(savedEmailKey, email);
    } else {
      localStorage.removeItem(savedEmailKey);
    }

    return true;
  } catch {
    return false;
  }
}

export function LoginForm() {
  const [savedEmail] = useState(readSavedEmail);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<FormStatus | null>(
    savedEmail ? { message: "Сессия восстановлена", kind: "success" } : null,
  );
  const emailInput = useRef<HTMLInputElement>(null);
  const passwordInput = useRef<HTMLInputElement>(null);
  const rememberInput = useRef<HTMLInputElement>(null);

  function showStatus(message: string, kind: StatusKind = "info"): void {
    setStatus({ message, kind });
  }

  function clearFieldError(field: keyof FieldErrors): void {
    setFieldErrors((previousErrors) => ({ ...previousErrors, [field]: "" }));
    showStatus("");
  }

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();

    const email = emailInput.current;
    const password = passwordInput.current;
    const remember = rememberInput.current;

    if (!email || !password || !remember) {
      return;
    }

    const login: LoginData = {
      email: email.value.trim().toLowerCase(),
      password: password.value,
    };
    const emailMessage = getEmailError(login.email, email.validity.typeMismatch);
    const passwordMessage = getPasswordError(login.password, password.minLength);
    const errors = { email: emailMessage, password: passwordMessage };

    if (emailMessage || passwordMessage) {
      // Сначала показываем ошибку, потом переводим фокус
      flushSync(() => setFieldErrors(errors));
      const firstInvalidInput = emailMessage ? email : password;
      firstInvalidInput.focus();
      showStatus("Проверьте выделенные поля", "error");
      return;
    }

    setFieldErrors(errors);

    if (!matchesDemoLogin(login)) {
      showStatus("Неверная почта или пароль", "error");
      return;
    }

    const saved = updateSavedEmail(remember.checked ? login.email : "");
    if (remember.checked && !saved) {
      showStatus("Вход выполнен. Браузер не сохранил сессию");
      return;
    }

    showStatus("Вход выполнен", "success");
  }

  function handleRememberChange(event: ChangeEvent<HTMLInputElement>): void {
    if (!event.currentTarget.checked && !updateSavedEmail("")) {
      showStatus("Браузер не смог удалить сохранённую сессию", "error");
    }
  }

  return (
    <>
      <form method="post" aria-labelledby="login-title" noValidate onSubmit={handleSubmit}>
        <SocialButtons onLogin={() => showStatus("Вход через соцсети недоступен")} />

        <LoginField
          id="email"
          label="Электронная почта"
          type="email"
          autoComplete="username"
          defaultValue={savedEmail}
          error={fieldErrors.email}
          inputRef={emailInput}
          onInput={() => clearFieldError("email")}
        />

        <LoginField
          id="password"
          label="Пароль"
          type="password"
          autoComplete="current-password"
          minLength={8}
          error={fieldErrors.password}
          inputRef={passwordInput}
          onInput={() => clearFieldError("password")}
        />

        <div className="remember-session">
          <input
            type="checkbox"
            id="remember"
            name="remember"
            defaultChecked={Boolean(savedEmail)}
            ref={rememberInput}
            onChange={handleRememberChange}
          />
          <label htmlFor="remember">Сохранять сессию</label>
        </div>

        <button type="submit">Войти</button>
      </form>

      <p id="form-status" className="form-status" role="status" data-kind={status?.kind}>
        {status?.message}
      </p>
    </>
  );
}
