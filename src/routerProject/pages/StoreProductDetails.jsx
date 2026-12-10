import { useParams } from "react-router";
import products from "../data/products";

function StoreProductDetails() {
  const { id } = useParams();

  const product = products.find(
    item => item.id === Number(id)
  );

  if (!product) {
    return <h2>Product not found</h2>;
  }

  return (
    <>
      <h1>{product.name}</h1>
      <p>Category: {product.category}</p>
      <p>Price: ₦{product.price}</p>
    </>
  );
}

export default StoreProductDetails;