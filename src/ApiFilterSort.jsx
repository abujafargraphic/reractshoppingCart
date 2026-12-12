
import { useState, useEffect } from "react";

function ApiFilterSort() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function getProducts() {
      setLoading(true);
      setError(null);

      try {
        let url = category
          ? `https://dummyjson.com/products/category/${category}`
          : "https://dummyjson.com/products";

        if (sortOrder) {
          url += `${category ? "?" : "&"}sortBy=price&order=${sortOrder}`;
        }

        const response = await fetch(url, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        setProducts(data.products);

      } catch (error) {
        if (error.name === "AbortError") {
          return;
        }

        console.error(error);
        setError("Unable to load products. Please try again.");
        setProducts([]);

      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    getProducts();

    return () => {
      controller.abort();
    };
  }, [category, sortOrder, retry]);

  return (
    <>
      <h1>Filter and Sort Products</h1>

      <div>
        <label>Filter by category: </label>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          <option value="beauty">Beauty</option>
          <option value="laptops">Laptops</option>
          <option value="smartphones">Smartphones</option>
        </select>
      </div>

      <div>
        <label>Sort by price: </label>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="">Default Order</option>
          <option value="asc">Cheapest First</option>
          <option value="desc">Most Expensive First</option>
        </select>
      </div>

      {loading && <p>Loading products...</p>}

      {error && (
        <div>
          <p>{error}</p>

          <button onClick={() => setRetry(prev => prev + 1)}>
            Try Again
          </button>
        </div>
      )}

      {!loading && !error && products.length === 0 && (
        <p>No products found.</p>
      )}

      {!loading && !error && products.length > 0 && (
        <div>
          {products.map((item) => (
            <div key={item.id}>
              <h3>{item.title}</h3>
              <p>Price: ${item.price}</p>
              <p>Category: {item.category}</p>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

export default ApiFilterSort;
