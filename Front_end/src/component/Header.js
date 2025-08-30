import "../style/Headerstyle.css";
import { Link } from "react-router-dom";
import cartImg from "../images/shopping-bag.png";
import logoImg from "../images/logo.png.png";


export default function Header(props) {
    return (
        <div className="title">
            <div className="grid">
                <div className="section-a">
                    <div className="titleimg">
                        <img src={logoImg} alt="Fynk Logo" />

                    </div>
                </div>
                <div className="section-b">
                    <div className="titlepurple">
                        <h1>Fynk</h1>
                        <p>Shop Smart. Shop Fynk.</p>
                    </div>
                </div>
                <div className="section-c">
                    <button className="headerbutton1">
                        <Link to="/">Logout</Link>
                    </button>
                    <div className="cart-container" onClick={props.openPopup}>

                        <img src={cartImg} alt="Cart" className="cart-icon" />
                        {props.cartCount > 0 && (
                            <span className="cart-count">{props.cartCount}</span>
                        )}
                        
                    </div>
                </div>
            </div>
        </div>

    );
    
}

