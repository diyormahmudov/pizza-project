import React from "react";
import { Link } from "react-router-dom";
import "../styles/Home.css";

function Home() {
  return (
    <div className="home-container">
      <video autoPlay loop muted playsInline className="hero-video">
        <source src="/videos/pizza.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="hero-overlay">
        <h1>Добро пожаловать! Наша пицца 🍕</h1>
        <Link to="/menu">
          <button className="order-btn">Заказать сейчас</button>
        </Link>
      </div>
    </div>
  );
}

export default Home;
