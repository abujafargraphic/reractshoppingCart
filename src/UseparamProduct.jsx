import { Link } from "react-router";
import { products } from "./UseparamProductsData";
function UseParamProduct() {


  return (
    <>
      <h1>Our Products</h1>

      {products.map(item => (
        <div key={item.id}>
          <h3>{item.name}</h3>
          <p>{item.price}</p>

          <Link to={`/useparam-products/${item.id}`}>
            View Details
          </Link>
        </div>
      ))}
    </>
  );
}

export default UseParamProduct;