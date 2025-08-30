
import { Link } from "react-router-dom";
import "../style/Orderconfo.css";

export default function Orderconf() {
  return (
    <div className="orderconf-container">
      <h2 className="orderconf-title">Order Confirmed!</h2>
      <p className="orderconf-message">
        Thank you for shopping with <span className="brand">FYNK</span>.  
        Your order has been placed successfully...
      </p>

      
      <Link to="/product" className="orderconf-btn">
        Continue Shopping
      </Link>
    </div>
  );
}

