
import { useEffect, useState } from "react";

function SafeProductsPractice() {
  const [category, setCategory] = useState("laptops");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    let ignore = false;

    async function getProducts() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `https://dummyjson.com/products/category/${category}`,
          {
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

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
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    getProducts();

    return () => {
      ignore = true;
      controller.abort();
    };
  }, [category]);

  return (
    <>
      <h1>Safe Products Practice</h1>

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

export default SafeProductsPractice;
