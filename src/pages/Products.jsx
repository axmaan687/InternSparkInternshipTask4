import { products } from "../data/products"
import ProductCard from "../components/ProductCard"

export default function Products(){

return(

<div className="products">

<h1>Our Products</h1>

<div className="product-grid">

{products.map(product => (

<ProductCard
key={product.id}
product={product}
/>

))}

</div>

</div>

)

}