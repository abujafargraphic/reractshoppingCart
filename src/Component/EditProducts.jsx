
import { useState } from "react";
import { getData } from "../services/api";

function EditProduct() {

    const [productId, setProductId] = useState("");
const [title, setTitle] = useState("");
const [price, setPrice] = useState("");
const [message, setMessage] = useState("");
const [error, setError] = useState("");

async function handleUpdate() {
  setMessage("");
setError("");

try {
  const updatedProduct = await getData(`/products/${productId}`, {
    method: "PATCH",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify({
      title,
      price: Number(price)
    })
  });

  setMessage("Product updated successfully!");

} catch (error) {
  setError(error.message);
}
}

  return (
<>
 return (
  <div>
    <h2>Edit Product</h2>

    <input
      type="number"
      placeholder="Product ID"
      value={productId}
      onChange={(e) => setProductId(e.target.value)}
    />

    <input
      type="text"
      placeholder="New product title"
      value={title}
      onChange={(e) => setTitle(e.target.value)}
    />

    <input
      type="number"
      placeholder="New product price"
      value={price}
      onChange={(e) => setPrice(e.target.value)}
    />

    <button onClick={handleUpdate}>
      Update Product
    </button>

    {message && <p>{message}</p>}
    {error && <p>{error}</p>}
  </div>
);

</>
  );
}

export default EditProduct;