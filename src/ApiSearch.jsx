import { useState, useEffect } from "react";

function ApiSearch() {
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
  const timer = setTimeout(() => {
    setDebouncedSearch(search);
  }, 500);

  return () => clearTimeout(timer);
}, [search]);
  
  useEffect(() => {
  async function searchProducts() {
    const response = await fetch(
      `https://dummyjson.com/products/search?q=${debouncedSearch}`
    );

    const data = await response.json();

    setProducts(data.products);
  }

  if (debouncedSearch.trim() !== "") {
    searchProducts();
  } else {
    setProducts([]);
  }
}, [debouncedSearch]);
  return (
    <>
      <h1>Search Products</h1>
      <input
  type="text"
  placeholder="Search products..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/> 

  {products.map((item) => (
  <div key={item.id}>
    <h3>{item.title}</h3>
    <p>Price: ${item.price}</p>
  </div>
))}
    </>
  );
}

export default ApiSearch;