import { Link } from "react-router-dom"

export default function Navbar(){

return(

<nav className="navbar">

<h2 className="logo">TechStore</h2>

<div className="nav-links">

<Link to="/">Home</Link>

<Link to="/about">About</Link>

<Link to="/products">Products</Link>

</div>

</nav>

)

}