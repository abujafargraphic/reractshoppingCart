import { useReducer } from "react";



function ProductManager() {
  const [products, dispatch] = useReducer(reducer, []);
   const product = {
  id: 1,
  name: "Book",
  price: 2000
}
  function reducer(state, action) {
  if (action.type === "add") {
    return [...state, action.product];
  }
  if (action.type === "delete") {
  return state.filter(item => item.id !== action.id);
}
if (action.type === "update") {
  return state.map(item =>
    item.id === action.id
      ? {...item, name: action.name, price:action.price}
      : item
  );
}

  return state;
}
  return (
    <>
      
       <button onClick={() => dispatch({type:"add" , product:product})}>
             add item</button>

      {products.map(item => (
        <div key={item.id}>
         <span> {item.name} </span> 
           <span>{item.price} </span>
           <button onClick={() => dispatch({type:"delete", id:item.id})}>
            delete item
           </button>
           <button onClick={() => dispatch({
  type: "update",
  id: item.id,
  name: "book 2",
  price: 1000
})}>edit item</button>
        </div>
         
      ))}
    </>
  );
}

export default ProductManager;