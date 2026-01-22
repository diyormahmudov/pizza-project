import React, { useState } from "react";
import "../styles/Menu.css";
import { IoMdClose, IoMdCart } from "react-icons/io";

const pizzas = [
  { id: 1, name: "Маргарита", ingredients: "Томатный соус, моцарелла, базилик", price: 8.99, img: "/images/pizza1.jpg" },
  { id: 2, name: "Пепперони", ingredients: "Томатный соус, моцарелла, пепперони", price: 10.99, img: "/images/pizza2.jpg" },
  { id: 3, name: "Гавайская", ingredients: "Томатный соус, моцарелла, ветчина, ананас", price: 11.49, img: "/images/pizza3.jpg" },
  { id: 4, name: "Четыре сыра", ingredients: "Моцарелла, пармезан, горгонзола, эдам", price: 12.99, img: "/images/pizza4.jpg" },
  { id: 1, name: "Маргарита", ingredients: "Томатный соус, моцарелла, базилик", price: 8.99, img: "/images/pizza1.jpg" },
  { id: 2, name: "Пепперони", ingredients: "Томатный соус, моцарелла, пепперони", price: 10.99, img: "/images/pizza2.jpg" },
  { id: 3, name: "Гавайская", ingredients: "Томатный соус, моцарелла, ветчина, ананас", price: 11.49, img: "/images/pizza3.jpg" },
  { id: 4, name: "Четыре сыра", ingredients: "Моцарелла, пармезан, горгонзола, эдам", price: 12.99, img: "/images/pizza4.jpg" },
  { id: 1, name: "Маргарита", ingredients: "Томатный соус, моцарелла, базилик", price: 8.99, img: "/images/pizza1.jpg" },
  { id: 2, name: "Пепперони", ingredients: "Томатный соус, моцарелла, пепперони", price: 10.99, img: "/images/pizza2.jpg" },
  { id: 3, name: "Гавайская", ingredients: "Томатный соус, моцарелла, ветчина, ананас", price: 11.49, img: "/images/pizza3.jpg" },
  { id: 4, name: "Четыре сыра", ingredients: "Моцарелла, пармезан, горгонзола, эдам", price: 12.99, img: "/images/pizza4.jpg" },
];

function Menu() {
  const [selectedPizza, setSelectedPizza] = useState(null);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showThanks, setShowThanks] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const addToCart = (pizza) => {
    setCart((prev) => {
      const exist = prev.find((item) => item.id === pizza.id);
      if (exist) {
        return prev.map((item) =>
          item.id === pizza.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...pizza, quantity: 1 }];
    });
    setSelectedPizza(null);
  };

  const handlePay = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setCart([]);
      setShowThanks(true);
      setShowToast(true);

      setTimeout(() => setShowThanks(false), 3000);
      setTimeout(() => setShowToast(false), 2500);
      setShowCart(false);
    }, 2000);
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="menu-container">
      <h1>Наше меню 🍕</h1>

      {/* Navbar cart icon */}
      <div className="cart-icon" onClick={() => setShowCart(true)}>
        <IoMdCart size={30} />
        {cart.length > 0 && <span className="cart-count">{cart.length}</span>}
      </div>

      {/* Pizzas */}
      <div className="pizza-grid">
        {pizzas.map((pizza) => (
          <div className="pizza-card" key={pizza.id}>
            <img src={pizza.img} alt={pizza.name} />
            <h2>{pizza.name}</h2>
            <p>{pizza.ingredients}</p>
            <p className="price">${pizza.price}</p>
            <button className="btn-task" onClick={() => setSelectedPizza(pizza)}>
              Выбрать
            </button>
          </div>
        ))}
      </div>

      {/* Pizza modal */}
      {selectedPizza && (
        <div className="modal-overlay" onClick={() => setSelectedPizza(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedPizza(null)} />
            <div className="modal-left">
              <img src={selectedPizza.img} alt={selectedPizza.name} />
            </div>
            <div className="modal-right">
              <h2>{selectedPizza.name}</h2>
              <p>{selectedPizza.ingredients}</p>
              <h3>${selectedPizza.price}</h3>
              <button className="modal-btn" onClick={() => addToCart(selectedPizza)}>
                В корзину
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cart modal */}
      {showCart && (
        <div className="cart-modal-overlay" onClick={() => setShowCart(false)}>
          <div className="cart-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowCart(false)} />
            <h2>🛒 Корзина</h2>
            {cart.length === 0 ? (
              <p>Корзина пуста</p>
            ) : (
              <>
                {cart.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <span>{item.name}</span>
                    <span>x{item.quantity}</span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
                <h3>Итого: ${totalPrice.toFixed(2)}</h3>
                <button className="pay-btn" onClick={handlePay}>
                  Оплатить
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Loader */}
      {isLoading && (
        <div className="loader-overlay">
          <div className="loader"></div>
          <p>Оплата обрабатывается...</p>
        </div>
      )}

      {/* Thanks */}
      {showThanks && (
        <div className="thanks">
          <h2>🙏 Спасибо за покупку!</h2>
          <p>Ваш заказ успешно оформлен 🍕</p>
          <button className="continue-btn" onClick={() => setShowThanks(false)}>
            🔁 Продолжить покупки
          </button>
        </div>
      )}

      {/* Toast */}
      {showToast && <div className="toast">✅ Оплата прошла успешно</div>}
    </div>
  );
}

export default Menu;
