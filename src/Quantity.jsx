import { useReducer } from "react"

function Quantity(){
const [quantity , dispatch] = useReducer(reducer, 0)

function reducer(state, action){
 if(action.type === "increase"){
    return state + 1;
 } 
 if(action.type === "decrease"){
    return state - 1;
 } 
 if(action.type === "reset"){
    return 0;
 }
 return state;
}
    return(
        <>
        <span>Quantity: {quantity}</span>

        <button onClick={() => dispatch({type:"increase"})}>
            Increse
        </button>

       

        <button onClick={() => dispatch({type:"reset"})}>
          Reset
        </button>

         <button onClick={() => dispatch({type:"decrease"})}>
          decrease
        </button>
        </>
    )
}

export default Quantity;