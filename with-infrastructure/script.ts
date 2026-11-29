type LoginData = {
  email: string;
  password: string;
};

type StatusKind = "info" | "success" | "error";

const demoLogin: LoginData = {
  email: "demo@example.com",
  password: "Demo2026",
};
const savedEmailKey = "login-session-email";

const loginForm = getElement("form", HTMLFormElement);
const emailInput = getElement("#email", HTMLInputElement);
const passwordInput = getElement("#password", HTMLInputElement);
const rememberInput = getElement("#remember", HTMLInputElement);
const emailError = getElement("#email-error", HTMLParagraphElement);
const passwordError = getElement("#password-error", HTMLParagraphElement);
const formStatus = getElement("#form-status", HTMLParagraphElement);
const socialButtons = document.querySelectorAll(".social-buttons button");

function getElement<T extends HTMLElement>(selector: string, elementType: new () => T): T {
  const element = document.querySelector(selector);

  if (!(element instanceof elementType)) {
    throw new Error(`Не найден ожидаемый элемент ${selector}`);
  }

  return element;
}

function getEmailError(email: string): string {
  if (!email) {
    return "Введите электронную почту";
  }

  if (emailInput.validity.typeMismatch) {
    return "Введите корректный адрес электронной почты";
  }

  return "";
}

function getPasswordError(password: string): string {
  if (!password) {
    return "Введите пароль";
  }

  if (password.length < passwordInput.minLength) {
    return `Пароль должен содержать не меньше ${passwordInput.minLength} символов`;
  }

  return "";
}

function showFieldError(
  input: HTMLInputElement,
  error: HTMLParagraphElement,
  message: string,
): void {
  error.textContent = message;
  error.hidden = message === "";
  input.setAttribute("aria-invalid", String(message !== ""));
}

function showStatus(message: string, kind: StatusKind = "info"): void {
  formStatus.dataset.kind = kind;
  formStatus.textContent = message;
}

function readSavedEmail(): string | null {
  try {
    return localStorage.getItem(savedEmailKey);
  } catch {
    return null;
  }
}

function updateSavedEmail(email: string): boolean {
  try {
    // Сохранённая почта служит отметкой об успешном входе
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

function handleSubmit(event: SubmitEvent): void {
  event.preventDefault();

  const login: LoginData = {
    email: emailInput.value.trim().toLowerCase(),
    password: passwordInput.value,
  };
  const emailMessage = getEmailError(login.email);
  const passwordMessage = getPasswordError(login.password);

  showFieldError(emailInput, emailError, emailMessage);
  showFieldError(passwordInput, passwordError, passwordMessage);

  if (emailMessage || passwordMessage) {
    const firstInvalidInput = emailMessage ? emailInput : passwordInput;
    firstInvalidInput.focus();
    showStatus("Проверьте выделенные поля", "error");
    return;
  }

  if (login.email !== demoLogin.email || login.password !== demoLogin.password) {
    showStatus("Неверная почта или пароль", "error");
    return;
  }

  const saved = updateSavedEmail(rememberInput.checked ? login.email : "");
  if (rememberInput.checked && !saved) {
    showStatus("Вход выполнен. Браузер не сохранил сессию");
    return;
  }

  showStatus("Вход выполнен", "success");
}

// Ошибки показывает скрипт, поэтому отключаем подсказки браузера
loginForm.noValidate = true;
loginForm.addEventListener("submit", handleSubmit);

emailInput.addEventListener("input", () => {
  showFieldError(emailInput, emailError, "");
  showStatus("");
});

passwordInput.addEventListener("input", () => {
  showFieldError(passwordInput, passwordError, "");
  showStatus("");
});

rememberInput.addEventListener("change", () => {
  if (!rememberInput.checked && !updateSavedEmail("")) {
    showStatus("Браузер не смог удалить сохранённую сессию", "error");
  }
});

for (const button of socialButtons) {
  button.addEventListener("click", () => {
    showStatus("Вход через соцсети недоступен");
  });
}

const savedEmail = readSavedEmail();
if (savedEmail === demoLogin.email) {
  emailInput.value = savedEmail;
  rememberInput.checked = true;
  showStatus("Сессия восстановлена", "success");
}
