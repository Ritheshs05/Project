import '../App.css';
import Productdisplay from './Productdisplay';
import Header from './Header';
import { useState } from 'react';

export default function Productpage() {
  const [cartCount, setCartCount] = useState(0);
  const [popupStatus, setPopupStatus] = useState(0);

  return (
    <div className="Apps">
      <Header cartCount={cartCount} openPopup={() => setPopupStatus(1)} />
      <Productdisplay
        updateCartCount={(count) => setCartCount(count)} 
        popupStatus={popupStatus}
        closePopup={() => setPopupStatus(0)}
      />
    </div>
  );
}


