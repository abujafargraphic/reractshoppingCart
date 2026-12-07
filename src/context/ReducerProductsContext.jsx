import { createContext, useEffect, useReducer } from "react";

export const ReducerProductsContext = createContext();
 function reducer(state, action){
    if(action.type === "add")
    return [...state, action.product]
if (action.type === "delete") { 
  return state.filter(item => item.id !== action.id);
 }
 if (action.type === "update") {
  return state.map(item =>
    item.id === action.id
      ? { ...item, ...action.product }
      : item
  );
} 
  return state;

 }
 

 function ReducerProductsProvider({ children }) {
const [products, dispatch] = useReducer(
  reducer,
  [],
  () => {
    const savedProducts = localStorage.getItem("reducerProducts");

    return savedProducts
      ? JSON.parse(savedProducts)
      : [];
  }
);

useEffect(() => {
    localStorage.setItem("reducerProducts", JSON.stringify(products))
}, [products])
  return (
    <ReducerProductsContext.Provider value={{ products, dispatch }}>
      {children}
    </ReducerProductsContext.Provider>
  );
}

export default ReducerProductsProvider;