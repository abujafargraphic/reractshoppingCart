import { useState } from "react";
import useLocalStorage from "./LocalStorage";


function Test(){
 const [products, setProducts] = useLocalStorage("products", []);
    const [name, Setname] = useState("")

    function addName(){
        setProducts(prev => [...prev, name])
         Setname("");
    }
    return(
           <>
        <input type="text" value={name} onChange={(e) => Setname(e.target.value)}/>
        <button onClick={() => addName()}>add name</button>
        {
            products.map(item => 
                <div>
                    <span>{item}</span>
                </div>
            )
        }
        </>
    )
}

export default Test;