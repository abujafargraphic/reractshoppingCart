
import { useState } from "react";
import { getData } from "../Services/Api";

function ReusableProducts({ products, setProducts }) {
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [editingProduct, setEditingProduct] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [updating, setUpdating] = useState(false);
  const [deletingProductId, setDeletingProductId] = useState(null);

 async function deleteProduct(id) {
  setMessage("");
  setError("");
 const confirmDelete = window.confirm(
  "Are you sure you want to delete this product?"
);

if (!confirmDelete) {
  return;
}
  const productToDelete = products.find(
    (product) => product.id === id
  );

 if (productToDelete.isLocal) {
  setDeletingProductId(id);

  setProducts((currentProducts) =>
    currentProducts.filter((product) => product.id !== id)
  );

  setMessage("Product deleted successfully!");
  setDeletingProductId(null);
  return;
}

  try {
    setDeletingProductId(id);
    await getData(`/products/${id}`, {
      method: "DELETE"
    });

    setProducts((currentProducts) =>
      currentProducts.filter(
        (product) => product.id !== id
      )
    );

    setMessage("Product deleted successfully!");
  } catch (error) {
    setError(error.message);
  }
   finally {
  setDeletingProductId(null);
}
}

  async function handleUpdate() {
    setMessage("");
    setError("");
    setUpdating(true);

    if (!editTitle.trim() || editPrice === "") {
      setError("Please enter a title and price.");
      return;
    } 
      if (editingProduct.isLocal) {
  setProducts((currentProducts) =>
    currentProducts.map((product) =>
      product.id === editingProduct.id
        ? {
            ...product,
            title: editTitle.trim(),
            price: Number(editPrice)
          }
        : product
    )
  );

  setEditingProduct(null);
  setEditTitle("");
  setEditPrice("");

  setMessage("Product updated successfully!");
  return;
}

    try {
      const updatedProduct = await getData(
        `/products/${editingProduct.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            title: editTitle,
            price: Number(editPrice)
          })
        }
      );

      setProducts((currentProducts) =>
        currentProducts.map((product) =>
          product.id === editingProduct.id
            ? { ...product, ...updatedProduct }
            : product
        )
      );

      setEditingProduct(null);
      setEditTitle("");
      setEditPrice("");

      setMessage("Product updated successfully!");
    } catch (error) {
      setError(error.message);
    } 
     finally {
  setUpdating(false);
}
  }

  return (
    <div>
      <h2>Reusable API Products</h2>

      {error && <p>{error}</p>}
      {message && <p>{message}</p>}

      {products.map((product) => (
        <div key={product.id}>
          <h3>{product.title}</h3>
          <p>Price: ${product.price}</p>
          <p>Product ID: {product.id}</p>

          <button
            onClick={() => {
              setEditingProduct(product);
              setEditTitle(product.title);
              setEditPrice(String(product.price));
              setMessage("");
              setError("");
            }}
          >
            Edit
          </button>

         <button
  onClick={() => deleteProduct(product.id)}
  disabled={deletingProductId === product.id}
>
  {deletingProductId === product.id ? "Deleting..." : "Delete"}
</button>

          {editingProduct?.id === product.id && (
            <div>
              <h4>Edit Product</h4>

              <input
                type="text"
                placeholder="Product title"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
              />

              <input
                type="number"
                placeholder="Product price"
                value={editPrice}
                onChange={(e) => setEditPrice(e.target.value)}
              />

              <button onClick={handleUpdate}>
                Save Changes
              </button>

              <button
                onClick={() => {
                  setEditingProduct(null);
                  setEditTitle("");
                  setEditPrice("");
                }}
              >
                Cancel
              </button>
            </div>
          )}

          <hr />
        </div>
      ))}
    </div>
  );
}

export default ReusableProducts;
