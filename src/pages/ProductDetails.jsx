import { useParams } from "react-router-dom"
import { products } from "../data/products"

export default function ProductDetails(){

const { id } = useParams()

const product = products.find(
p => p.id === parseInt(id)
)

return(

<div className="product-details">

<img src={product.image} alt={product.name}/>

<div>

<h1>{product.name}</h1>

<h2>{product.price}</h2>

<p>{product.description}</p>

<button className="buy-btn">
Add to Cart
</button>

</div>

</div>

)

}