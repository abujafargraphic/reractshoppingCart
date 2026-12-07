import { useState, useContext } from "react";
import { ReducerProductsContext } from "../context/ReducerProductsContext";

function ReducerAddProducts() {
  const { dispatch } = useContext(ReducerProductsContext);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  
  function handleSubmit(e) {
  e.preventDefault();

  const newProduct = {
    id: Date.now(),
    name,
    price: Number(price)
  };

  dispatch({
    type: "add",
    product: newProduct
  });

  setName("");
  setPrice("");
};
  return (
    <form onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Product name"
      />

      <input
        value={price}
        onChange={e => setPrice(e.target.value)}
        placeholder="Product price"
        type="number"
      />

      <button type="submit">Add Product</button>
    </form>
  );
}

export default ReducerAddProducts;