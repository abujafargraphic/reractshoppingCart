import { useRef } from "react";

function Useref(){
    const myInput = useRef(null)
    function handleFocus() {
    myInput.current.focus()
}
    return(
        <> 
        <input type="text" ref={myInput}
         placeholder="text"></input>
         <button onClick={handleFocus}>Click</button>
        </>
    )      
}

export default Useref;