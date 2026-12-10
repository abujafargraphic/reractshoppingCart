import { Link } from "react-router";
import products from "../data/products";

function StoreProducts() {
  return (
    <>
      <h1>Our Products</h1>
     {products.map(item => (
  <div key={item.id}>
    <h3>{item.name}</h3>
    <p>Category: {item.category}</p>
    <p>Price: ₦{item.price}</p>

    <Link to={`/store-products/${item.id}`}>
      View Details
    </Link>
  </div>
))}
   
    </>
  );
}

export default StoreProducts;