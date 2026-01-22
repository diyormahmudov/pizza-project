import React, { useState } from "react";
import { resetPassword } from "../api/auth";
import "../styles/Auth.css";

export default function ResetPassword() {
  const [form, setForm] = useState({ token: "", password: "" });

  const submit = async (e) => {
    e.preventDefault();
    await resetPassword(form);
    alert("✅ Пароль обновлён");
  };

  return (
    <form className="auth-card" onSubmit={submit}>
      <h2>Сброс пароля</h2>
      <input placeholder="Token" onChange={e => setForm({ ...form, token: e.target.value })} />
      <input type="password" placeholder="Новый пароль" onChange={e => setForm({ ...form, password: e.target.value })} />
      <button>Обновить</button>
    </form>
  );
}
