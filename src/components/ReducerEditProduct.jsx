
import { useContext, useState } from "react";
import { ReducerProductsContext } from "../context/ReducerProductsContext";

function ReducerEditProduct() {
  const { products, dispatch } = useContext(ReducerProductsContext);

  const [editId, setEditId] = useState(null);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  function handleUpdate(e) {
    e.preventDefault();

    dispatch({
      type: "update",
      id: editId,
      product: {
        name,
        price: Number(price)
      }
    });

    setEditId(null);
    setName("");
    setPrice("");
  }

  return (
    <>
      {products.map(item => (
        <div key={item.id}>
          <span>{item.name}</span>
          <span>{item.price}</span>

          <button
            onClick={() => {
              setEditId(item.id);
              setName(item.name);
              setPrice(String(item.price));
            }}
          >
            Edit
          </button>
        </div>
      ))}

      {editId !== null && (
        <form onSubmit={handleUpdate}>
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Product name"
          />

          <input
            type="number"
            value={price}
            onChange={e => setPrice(e.target.value)}
            placeholder="Product price"
          />

          <button type="submit">
            Save Changes
          </button>

          <button
            type="button"
            onClick={() => {
              setEditId(null);
              setName("");
              setPrice("");
            }}
          >
            Cancel
          </button>
        </form>
      )}
    </>
  );
}

export default ReducerEditProduct;
