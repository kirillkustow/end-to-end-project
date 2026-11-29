import { describe, expect, it } from "vitest";
import { getEmailError, getPasswordError, matchesDemoLogin } from "./login";

describe("Проверка почты", () => {
  it("просит ввести почту, если поле пустое", () => {
    expect(getEmailError("", false)).toBe("Введите электронную почту");
  });

  it("показывает ошибку, если адрес введён с ошибкой", () => {
    expect(getEmailError("demo", true)).toBe("Введите корректный адрес электронной почты");
  });

  it("принимает корректный адрес", () => {
    expect(getEmailError("demo@example.com", false)).toBe("");
  });
});

describe("Проверка пароля", () => {
  it("просит ввести пароль, если поле пустое", () => {
    expect(getPasswordError("", 8)).toBe("Введите пароль");
  });

  it("отклоняет пароль из семи символов", () => {
    expect(getPasswordError("1234567", 8)).toBe("Пароль должен содержать не меньше 8 символов");
  });

  it("принимает пароль из восьми символов", () => {
    expect(getPasswordError("12345678", 8)).toBe("");
  });
});

describe("Проверка тестовой пары", () => {
  it("принимает правильную почту и пароль", () => {
    expect(matchesDemoLogin({ email: "demo@example.com", password: "Demo2026" })).toBe(true);
  });

  it("отклоняет неверный пароль", () => {
    expect(matchesDemoLogin({ email: "demo@example.com", password: "Wrong123" })).toBe(false);
  });

  it("отклоняет неверную почту", () => {
    expect(matchesDemoLogin({ email: "other@example.com", password: "Demo2026" })).toBe(false);
  });
});
