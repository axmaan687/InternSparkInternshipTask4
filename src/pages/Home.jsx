import { Link } from "react-router-dom"

export default function Home(){

return(

<div>

<section className="hero">

<h1>Discover The Future of Technology</h1>

<p>
Explore the latest gadgets, electronics and innovative devices.
</p>

<Link to="/products">
<button className="hero-btn">Explore Products</button>
</Link>

</section>

<section className="features">

<div className="feature">
<h3>Fast Delivery</h3>
<p>Get products delivered quickly.</p>
</div>

<div className="feature">
<h3>Premium Quality</h3>
<p>Top quality gadgets.</p>
</div>

<div className="feature">
<h3>Secure Payment</h3>
<p>100% safe payment system.</p>
</div>

</section>

</div>

)

}