import { useContext } from "react";
import { ReducerProductsContext } from "../context/ReducerProductsContext";

function ReducerDeleteProducts() {
  const { products, dispatch } = useContext(ReducerProductsContext);

  return (
    <>
      {products.map(item => (
        <div key={item.id}>
          <span>{item.name}</span>

          <button
            onClick={() => dispatch({
              type: "delete",
              id: item.id
            })}
          >
            Delete
          </button>
        </div>
      ))}
    </>
  );
}

export default ReducerDeleteProducts;