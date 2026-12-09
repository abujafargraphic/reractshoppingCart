 
 import { useParams } from "react-router";
import { products } from "./UseparamProductsData";

function UseParamDetails() {
  const { id } = useParams();

  const product = products.find(
  item => item.id === Number(id)
);

  return (
    <>
        {product ? (
      <div>
        <h2>{product.name}</h2>
        <p>{product.price}</p>
      </div>
    ) : (
      <h2>Product not found!</h2>
    )}

    </>
  );
}

export default UseParamDetails;