
import { useEffect, useState } from "react";

function RaceConditionPractice() {
  const [category, setCategory] = useState("laptops");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function getProducts() {
      setLoading(true);
      setError(null);

      try {
        // Artificial delay to demonstrate race conditions
        await new Promise((resolve) => {
          setTimeout(resolve, category === "laptops" ? 3000 : 500);
        });

        const response = await fetch(
          `https://dummyjson.com/products/category/${category}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        // Only the latest request can update products
        if (!ignore) {
          setProducts(data.products);
        }
      } catch (error) {
        if (error.name === "AbortError") {
          return;
        }

        if (!ignore) {
          console.error(error);
          setError("Unable to load products. Please try again.");
          setProducts([]);
        }
      } finally {
        // Only the latest request can stop loading
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    getProducts();

    // Cleanup: prevent outdated requests from updating state
    return () => {
      ignore = true;
    };
  }, [category]);

  return (
    <>
      <h1>Race Condition Practice</h1>

      <button onClick={() => setCategory("laptops")}>
        Laptops
      </button>

      <button onClick={() => setCategory("smartphones")}>
        Smartphones
      </button>

      <h2>Category: {category}</h2>

      {loading && <p>Loading products...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && products.length === 0 && (
        <p>No products found.</p>
      )}

      {products.map((item) => (
        <p key={item.id}>{item.title}</p>
      ))}
    </>
  );
}

export default RaceConditionPractice;
