import React from "react";
import "../styles/About.css"
import imgPeople from '../imgs/5445358013062516103.jpg'
function About() {
  return (
    <div className="about-container">
      <section className="about-hero">
        <h1>🍕 О нас</h1>
        <p>
          Добро пожаловать в нашу пиццерию! Мы создаём настоящие итальянские пиццы с любовью и качественными ингредиентами.
        </p>
      </section>

      <section className="about-history">
        <h2>Наша история</h2>
        <p>
          Наша пиццерия открылась в 2020 году с одной целью: приносить радость людям через вкусную пиццу.
          Мы используем только свежие ингредиенты, готовим тесто вручную и заботимся о каждой детали.
        </p>
      </section>

      <section className="about-why">
        <h2>Почему выбирают нас</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>Свежие ингредиенты</h3>
            <p>Мы используем только качественные продукты от проверенных поставщиков.</p>
          </div>
          <div className="feature-card">
            <h3>Быстрая доставка</h3>
            <p>Ваша пицца приедет горячей и вкусной в кратчайшие сроки.</p>
          </div>
          <div className="feature-card">
            <h3>Любовь к делу</h3>
            <p>Каждая пицца приготовлена с вниманием и заботой о клиенте.</p>
          </div>
        </div>
      </section>

      <section className="about-team">
        <h2>Наша команда</h2>
        <div className="team-grid">
          <div className="team-member">
            <img src={imgPeople} alt="Chef" />
            <h4>Diyor</h4>
            <p>Главный пиццайоло</p>
          </div>
    
        </div>
      </section>
    </div>
  );
}

export default About;
