import { createContext, useReducer } from "react";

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
 }
 

 function ReducerProductsProvider({ children }) {
  const [products, dispatch] = useReducer(reducer, []);

  return (
    <ReducerProductsContext.Provider value={{ products, dispatch }}>
      {children}
    </ReducerProductsContext.Provider>
  );
}

export default ReducerProductsProvider;