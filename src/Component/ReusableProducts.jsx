import { useEffect, useState } from "react";
import { getData } from "../Services/Api";


function ReusableProducts() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

useEffect(() => {
  async function loadProducts() {
    setLoading(true);
    setError("");

    try {
      const data = await getData("/products");
      setProducts(data.products);
    } catch (error) {
      console.log(error.message);
      setError(error.message);
    } 
     finally {
  setLoading(false);
}
  }

  loadProducts();
}, []);

  return (
    <div>
      <h2>Reusable API Products</h2>
     {loading && <p>Loading products...</p>}

{error && <p>{error}</p>}

{!loading && !error && products.map((product) => (
  <p key={product.id}>{product.title}</p>
))}
    </div>
  );
}

export default ReusableProducts;