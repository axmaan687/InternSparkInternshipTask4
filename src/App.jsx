import { Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import About from "./pages/About"
import Products from "./pages/Products"
import ProductDetails from "./pages/ProductDetails"
import "./App.css"

export default function App() {

return (

<div>

<Navbar />

<Routes>

<Route path="/" element={<Home />} />

<Route path="/about" element={<About />} />

<Route path="/products" element={<Products />} />

<Route path="/product/:id" element={<ProductDetails />} />

</Routes>

<footer className="footer">
© 2026 TechStore | All Rights Reserved
</footer>

</div>

)

}