import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./component/Home";
import Productpage from "./component/Productpage";
import Orderconf from "./component/Orderconf";
import Productdisplay from "./component/Productdisplay";

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product" element={<Productpage />} />
          <Route path="/ordconf" element={<Orderconf />} />


        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;

