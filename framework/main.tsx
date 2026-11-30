import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { LoginForm } from "./LoginForm";
import "./styles.css";

const root = document.getElementById("root");

if (!root) {
  throw new Error("Не найден корневой элемент");
}

createRoot(root).render(
  <StrictMode>
    <header>
      <p>Аккаунт</p>
    </header>

    <main>
      <h1 id="login-title">Вход в аккаунт</h1>
      <LoginForm />
    </main>

    <footer>
      <a href="#login-title">К форме входа</a>
    </footer>
  </StrictMode>,
);
