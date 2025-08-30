import { useState, useEffect } from "react";
import axios from "axios";
import "../style/gridstyle.css";
import Popup from "./Popup";

export default function Productdisplay(props) {
  const [product, setProduct] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/fruits/all")
      .then(res => {
        setProduct(res.data);
      })
      .catch(err => console.error(err));
  }, []);

  function increment(id) {
    let IA = product.map((val) => {
      if (val.id === id) {
        return { ...val, ordered_q: val.ordered_q + 1 };
      } else return val;
    });
    updateCartCount(IA);
    setProduct(IA);
  }

  function decrement(id) {
    let DA = product.map((val) => {
      if (val.id === id) {
        return {
          ...val,
          ordered_q: Math.max(0, val.ordered_q - 1)
        };
      } else return val;
    });
    updateCartCount(DA);
    setProduct(DA);
  }

  function addtocart(id) {
    let IA = product.map((val) => {
      if (val.id === id) {
        return { ...val, addedtocart: 1 };
      } else return val;
    });
    updateCartCount(IA);
    setProduct(IA);
  }

  function removeFromCart(id) {
    let updated = product.map((val) => {
      if (val.id === id) {
        return { ...val, addedtocart: 0, ordered_q: 0 };
      }
      return val;
    });
    updateCartCount(updated);
    setProduct(updated);
  }

  function updateCartCount(arr) {
    let count = 0;
    arr.forEach((val) => {
      if (val.addedtocart === 1 && val.ordered_q > 0) count++;
    });

    if (typeof props.updateCartCount === "function") {
      props.updateCartCount(count);
    }
  }

  return (
    <>
      <div className="products-container">
        <div className="products-grid">
          {product.map((val) => (
            <div className="product-card" key={val.id}>
              <img className="product-image" src={val.img} alt={val.name} />
              <h2 className="product-title">{val.name}</h2>
              <div className="product-price">
                <span>₹{val.price}</span> 
              </div>

              <div className="quantity-controls">
                <button className="quantity-btn" onClick={() => increment(val.id)}>+</button>
                <span>₹{val.ordered_q * val.price}</span>
                <button className="quantity-btn" onClick={() => decrement(val.id)}>-</button>
                <span>{val.ordered_q * val.quantity}kg</span>
              </div>

              <button className="add-to-cart-btn" onClick={() => addtocart(val.id)}>
                Add to cart
              </button>
            </div>
          ))}
        </div>
      </div>

      <Popup
        product={product}
        popupStatus={props.popupStatus}
        increment={increment}
        decrement={decrement}
        removeFromCart={removeFromCart}
        closePopup={props.closePopup}
      />
    </>
  );
}

