import { useParams } from "react-router";

function ProductDetails() {
  const { id } = useParams();

  const products = [
    { id: 1, name: "Book", price: 50 },
    { id: 2, name: "Bag", price: 100 },
    { id: 3, name: "Pen", price: 20 }
  ];

  const product = products.find(
    item => item.id === Number(id)
  );

  return (
    <>
      <h1>Product Details</h1>

      {product ? (
        <div>
          <p>Name: {product.name}</p>
          <p>Price: {product.price}</p>
        </div>
      ) : (
        <p>Product not found</p>
      )}
    </>
  );
}

export default ProductDetails;