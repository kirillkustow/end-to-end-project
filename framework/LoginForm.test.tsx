import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { LoginForm } from "./LoginForm";

afterEach(() => {
  cleanup();
  localStorage.clear();
});

function renderForm() {
  return render(
    <>
      <h1 id="login-title">Вход в аккаунт</h1>
      <LoginForm />
    </>,
  );
}

function enterLogin(email: string, password: string) {
  fireEvent.input(screen.getByLabelText("Электронная почта"), { target: { value: email } });
  fireEvent.input(screen.getByLabelText("Пароль"), { target: { value: password } });
}

function submitForm() {
  fireEvent.click(screen.getByRole("button", { name: "Войти" }));
}

describe("Форма входа", () => {
  it("показывает ошибки пустых полей и переводит фокус на почту", () => {
    renderForm();
    submitForm();

    const email = screen.getByLabelText("Электронная почта");
    expect(screen.getByText("Введите электронную почту").hidden).toBe(false);
    expect(screen.getByText("Введите пароль").hidden).toBe(false);
    expect(email.getAttribute("aria-invalid")).toBe("true");
    expect(document.activeElement).toBe(email);
  });

  it("отклоняет некорректную почту и короткий пароль", () => {
    renderForm();
    enterLogin("demo", "1234567");
    submitForm();

    expect(screen.getByText("Введите корректный адрес электронной почты").hidden).toBe(false);
    expect(screen.getByText("Пароль должен содержать не меньше 8 символов").hidden).toBe(false);
  });

  it("показывает сообщение при неверном пароле", () => {
    renderForm();
    enterLogin("demo@example.com", "Wrong123");
    submitForm();

    expect(screen.getByRole("status").textContent).toBe("Неверная почта или пароль");
    expect(localStorage.length).toBe(0);
  });

  it("выполняет вход без сохранения, если галочка снята", () => {
    renderForm();
    enterLogin("demo@example.com", "Demo2026");
    submitForm();

    expect(screen.getByRole("status").textContent).toBe("Вход выполнен");
    expect(localStorage.length).toBe(0);
  });

  it("сохраняет почту и восстанавливает сессию при повторном открытии", () => {
    const form = renderForm();
    enterLogin("demo@example.com", "Demo2026");
    fireEvent.click(screen.getByRole("checkbox", { name: "Сохранять сессию" }));
    submitForm();

    expect(localStorage.length).toBe(1);
    expect(localStorage.getItem("login-session-email")).toBe("demo@example.com");

    form.unmount();
    renderForm();

    expect(screen.getByLabelText<HTMLInputElement>("Электронная почта").value).toBe(
      "demo@example.com",
    );
    expect(screen.getByLabelText<HTMLInputElement>("Пароль").value).toBe("");
    expect(
      screen.getByRole<HTMLInputElement>("checkbox", { name: "Сохранять сессию" }).checked,
    ).toBe(true);
    expect(screen.getByRole("status").textContent).toBe("Сессия восстановлена");
  });

  it("удаляет сохранённую почту, если снять галочку", () => {
    localStorage.setItem("login-session-email", "demo@example.com");
    renderForm();
    fireEvent.click(screen.getByRole("checkbox", { name: "Сохранять сессию" }));

    expect(localStorage.getItem("login-session-email")).toBeNull();
  });

  it.each(["VK", "GitHub"])("показывает подсказку при входе через %s", (social) => {
    renderForm();
    fireEvent.click(screen.getByRole("button", { name: `Войти через ${social}` }));

    expect(screen.getByRole("status").textContent).toBe("Вход через соцсети недоступен");
  });
});
