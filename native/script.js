const demoEmail = "demo@example.com";
const demoPassword = "Demo2026";
const savedEmailKey = "login-session-email";

const loginForm = document.querySelector("form");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const rememberInput = document.querySelector("#remember");
const emailError = document.querySelector("#email-error");
const passwordError = document.querySelector("#password-error");
const formStatus = document.querySelector("#form-status");
const socialButtons = document.querySelectorAll(".social-buttons button");

function getEmailError(email) {
  if (!email) {
    return "Введите электронную почту";
  }

  if (emailInput.validity.typeMismatch) {
    return "Введите корректный адрес электронной почты";
  }

  return "";
}

function getPasswordError(password) {
  if (!password) {
    return "Введите пароль";
  }

  if (password.length < passwordInput.minLength) {
    return `Пароль должен содержать не меньше ${passwordInput.minLength} символов`;
  }

  return "";
}

function showFieldError(input, error, message) {
  error.textContent = message;
  error.hidden = message === "";
  input.setAttribute("aria-invalid", String(message !== ""));
}

function showStatus(message, kind = "info") {
  formStatus.dataset.kind = kind;
  formStatus.textContent = message;
}

function readSavedEmail() {
  try {
    return localStorage.getItem(savedEmailKey);
  } catch {
    return null;
  }
}

function updateSavedEmail(email) {
  try {
    // Сохранённая почта служит отметкой об успешном входе.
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

function handleSubmit(event) {
  event.preventDefault();

  const email = emailInput.value.trim().toLowerCase();
  const password = passwordInput.value;
  const emailMessage = getEmailError(email);
  const passwordMessage = getPasswordError(password);

  showFieldError(emailInput, emailError, emailMessage);
  showFieldError(passwordInput, passwordError, passwordMessage);

  if (emailMessage || passwordMessage) {
    const firstInvalidInput = emailMessage ? emailInput : passwordInput;
    firstInvalidInput.focus();
    showStatus("Проверьте выделенные поля", "error");
    return;
  }

  if (email !== demoEmail || password !== demoPassword) {
    showStatus("Неверная почта или пароль", "error");
    return;
  }

  const saved = updateSavedEmail(rememberInput.checked ? email : "");
  if (rememberInput.checked && !saved) {
    showStatus("Вход выполнен. Браузер не сохранил сессию");
    return;
  }

  showStatus("Вход выполнен", "success");
}

// Ошибки показывает скрипт, поэтому отключаем подсказки браузера.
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
if (savedEmail === demoEmail) {
  emailInput.value = savedEmail;
  rememberInput.checked = true;
  showStatus("Сессия восстановлена", "success");
}
