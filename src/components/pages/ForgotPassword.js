import React, { useState } from "react";
import { forgotPassword } from "../api/auth";
import "../styles/Auth.css";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    await forgotPassword({ email });
    alert("📧 Письмо отправлено");
  };

  return (
    <form className="auth-card" onSubmit={submit}>
      <h2>Забыли пароль?</h2>
      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <button>Отправить</button>
    </form>
  );
}
