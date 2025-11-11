import { Route, Routes } from "react-router-dom";
import "./App.css";
import Footer from "./Components/Footer";
import Home from "./Components/Home";
import Products from "./Components/Products";
import MyCart from "./Components/MyCart";
// import Navbar from "./Components/Navbar"

function App() {
  return (
    <>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/about" element={""} />
        <Route path="/cart" element={<MyCart />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
