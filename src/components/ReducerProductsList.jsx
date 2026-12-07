

import { useContext } from "react";
import { ReducerProductsContext } from "../context/ReducerProductsContext";

function ReducerProductsList() {
  const { products } = useContext(ReducerProductsContext);

  return (
    <>
      {products.map(item => (
        <div key={item.id}>
          <span>{item.name}</span>
          <span>{item.price}</span>
        </div>
      ))}
    </>
  );
}

export default ReducerProductsList;