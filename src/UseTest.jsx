import { useState } from "react";
import useLocalStorage from "./useLocalStorage";

function UseTest(){
    const [products, setProducts] = useLocalStorage("products", []);
    const [name, Setname] = useState("")

    function addName(){
        setProducts(prev => [...prev, name])
    }
    return(
        <>
        <input type="name" value={name} onChange={(e) => Setname(e.target.value)}/>
        <button onClick={() => addName()}>add name</button>
        {
            products.map(item => {
                <div>
                    <span>{item}</span>
                </div>
            })
        }
        </>
    )
}
export default UseTest;