import { useReducer } from "react";



function Counter() {
  const [count, dispatch] = useReducer(reducer, 0);

  function reducer(state, action) {
  if (action.type === "increase") {
    return state + 1;
  }

  if (action.type === "decrease") {
    return state - 1;
  } 
  if(action.type === "Reset"){
    return state = 0;
  }
   
  
} 

  return (
    <>
      <h1>{count}</h1>

      <button onClick={() => dispatch({ type: "increase" })}>
        Increase
      </button>

      <button onClick={() => dispatch({ type: "decrease" })}>
        Decrease
      </button>

      <button onClick={() => dispatch({type:"Reset"})}>
        Reset
      </button>
    </>
  );
}

export default Counter;