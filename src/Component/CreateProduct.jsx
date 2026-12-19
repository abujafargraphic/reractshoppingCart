
import { useState } from "react";
import { getData } from "../Services/Api";

function CreateProduct({ onProductCreated }) {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [createdProduct, setCreatedProduct] = useState(null);

  async function handleSubmit() {
    setMessage("");
    setError("");
    setCreatedProduct(null);

    if (!title.trim() || price === "" || Number(price) <= 0) {
      setError("Please enter a valid title and price.");
      return;
    }

    try {
      const product = await getData("/products/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title,
          price: Number(price)
        })
      });

      setCreatedProduct(product);
      onProductCreated(product);

      setMessage("Product created successfully!");

      setTitle("");
      setPrice("");
    } catch (error) {
      setError(error.message);
    }
  }

  return (
    <div>
      <h2>Create New Product</h2>

      <input
        type="text"
        placeholder="Product title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="number"
        placeholder="Product price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <button onClick={handleSubmit}>
        Create Product
      </button>

      {message && <p>{message}</p>}
      {error && <p>{error}</p>}

      {createdProduct && (
        <div>
          <h3>Created Product</h3>
          <p>Title: {createdProduct.title}</p>
          <p>Price: ${createdProduct.price}</p>
          <p>Product ID: {createdProduct.id}</p>
        </div>
      )}
    </div>
  );
}

export default CreateProduct;
