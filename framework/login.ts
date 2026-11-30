export type LoginData = {
  email: string;
  password: string;
};

export const demoLogin: LoginData = {
  email: "demo@example.com",
  password: "Demo2026",
};

export function getEmailError(email: string, hasInvalidFormat: boolean): string {
  if (!email) {
    return "Введите электронную почту";
  }

  if (hasInvalidFormat) {
    return "Введите корректный адрес электронной почты";
  }

  return "";
}

export function getPasswordError(password: string, minLength: number): string {
  if (!password) {
    return "Введите пароль";
  }

  if (password.length < minLength) {
    return `Пароль должен содержать не меньше ${minLength} символов`;
  }

  return "";
}

export function matchesDemoLogin(login: LoginData): boolean {
  return login.email === demoLogin.email && login.password === demoLogin.password;
}
