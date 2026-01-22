import React from "react";
import "../styles/Contact.css";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

function Contact() {
  return (
    <div className="contact-container">
      {/* HEADER */}
      <div className="contact-header">
        <h1>📞 Свяжитесь с нами</h1>
        <p>Мы всегда рады вашим вопросам и заказам</p>
      </div>

      {/* CONTENT */}
      <div className="contact-content">
        {/* INFO */}
        <div className="contact-info">
          <h2>Контакты</h2>

          <div className="info-item">
            <FaPhoneAlt />
            <span>+998 90 123 45 67</span>
          </div>

          <div className="info-item">
            <FaEnvelope />
            <span>pizza@mail.com</span>
          </div>

          <div className="info-item">
            <FaMapMarkerAlt />
            <span>Ташкент, ул. Центральная 12</span>
          </div>
        </div>

        {/* FORM */}
        <form className="contact-form">
          <h2>Напишите нам</h2>

          <input type="text" placeholder="Ваше имя" required />
          <input type="email" placeholder="Email" required />
          <textarea placeholder="Сообщение" rows="5" required />

          <button type="submit">Отправить</button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
