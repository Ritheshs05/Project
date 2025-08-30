import { Link } from "react-router-dom";
import "../style/Popupstyle.css";

export default function Popup({ product, popupStatus, increment, decrement, removeFromCart, closePopup }) {
  if (popupStatus !== 1) return null;

  const cartItems = product.filter(val => val.addedtocart === 1 && val.ordered_q > 0);

  return (
    <div className="popup-overlay">
      <div className="popup-container">
        <button className="close-btn" onClick={closePopup}>×</button>
        <h2>Your Cart</h2>

        {cartItems.length === 0 ? (
          <p className="empty-cart">Your cart is empty</p>
        ) : (
          cartItems.map(val => (
            <div className="cart-item" key={val.id}>
              <img src={val.img} alt={val.name} />

              <div className="cart-details">
                <span className="product-name">{val.name}</span>
                <span>Price: ₹{val.price}</span>
                <span>Total: ₹{val.price * val.ordered_q}</span>
              </div>

              <div className="quantity-controls">
                <button className="quantity-btn" onClick={() => decrement(val.id)}>-</button>
                <span>{val.ordered_q} × {val.quantity}kg</span>
                <button className="quantity-btn" onClick={() => increment(val.id)}>+</button>
              </div>

              <button className="remove-btn" onClick={() => removeFromCart(val.id)}>
                Remove
              </button>
            </div>
          ))
        )}

        <div className="cart-total">
          Grand Total: ₹
          {product.reduce((acc, val) => acc + (val.addedtocart ? val.price * val.ordered_q : 0), 0)}
        </div>
        <Link to={"/ordconf"} className="confirm-btn">Confirm Order</Link >
      </div>
    </div>
  );
}




