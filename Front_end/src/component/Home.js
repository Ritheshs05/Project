import { Link } from "react-router-dom";
import axios from "axios";
import "../style/Homestyle.css";

export default function Home() {
  const handleSubmit = () => {
    axios.post("http://localhost:8080/api/users", {
      name: document.getElementById("name").value,
      mobile: document.getElementById("mobile").value,
      password: document.getElementById("password").value
    })
    .then(() => {
      console.log("Data sent successfully");
    })
    .catch((err) => {
      console.error("Error while saving user:", err);
    });
  };

  return (
    <div className="bg-img">
      <div className="input-box">
        <ul>
          <li><h2 className="hee">Step Into FYNK</h2></li>
          <li><input id="name" className="homeint" type="text" placeholder="Name" /></li>
          <li><input id="mobile" className="homeint" type="number" placeholder="Mobile Number" /></li>
          <li><input id="password" className="homeint" type="password" placeholder="Set Password" /></li>
        </ul>

        <button className="buttonss" onClick={handleSubmit}>
          <Link to="/product">Unlock FYNK</Link>
        </button>
      </div>
    </div>
  );
}


