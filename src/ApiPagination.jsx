 

 import { useState, useEffect } from "react";

function ApiPagination() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  const limit = 5;
  const skip = (page - 1) * limit;
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


const totalPages = Math.ceil(total / limit);

useEffect(() => {
  async function getProducts() {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(
        `https://dummyjson.com/products?limit=${limit}&skip=${skip}`
      );

      if (!response.ok) {
        throw new Error("Unable to fetch products");
      }

      const data = await response.json();

      setProducts(data.products);
      setTotal(data.total);

    } catch (error) {
      console.error(error);
      setError("Unable to load products. Please try again.");

    } finally {
      setLoading(false);
    }
  }

  getProducts();
}, [page]);
 
    
return (
  <>
    <h1>My Products</h1>

    {loading && <p>Loading products...</p>}

    {error && <p>{error}</p>}

    {!loading && !error && (
      <>
        {products.map((item) => (
          <div key={item.id}>
            <h3>{item.title}</h3>
            <p>Price: ${item.price}</p>
          </div>
        ))}

        <div>
          <button
            disabled={page === 1}
            onClick={() => setPage(prev => prev - 1)}
          >
            Previous
          </button>

          <span> Page {page} of {totalPages} </span>

          <button
            disabled={page === totalPages}
            onClick={() => setPage(prev => prev + 1)}
          >
            Next
          </button>
        </div>
      </>
    )}
  </>
);

  
}

export default ApiPagination;