
import { useEffect, useState } from "react";
import { getData } from "../Services/Api";
import CreateProduct from "./CreateProduct";
import ReusableProducts from "./ReusableProducts";

function ProductManager() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProducts() {
      setLoading(true);
      setError("");

      try {
        const data = await getData("/products");
        setProducts(data.products);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  function addProduct(newProduct) {
  setProducts((currentProducts) => [
    { ...newProduct, isLocal: true },
    ...currentProducts
  ]);
}

  return (
    <div>
      <h2>Product Management System</h2>

      <CreateProduct onProductCreated={addProduct} />

      {loading && <p>Loading products...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && (
        <ReusableProducts
          products={products}
          setProducts={setProducts}
        />
      )}
    </div>
  );
}

export default ProductManager;
