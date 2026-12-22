import { useState } from "react";
import { GetProduct } from "./CrudApi";

function CrudeCreateProduct({onCreateProduct}){

    const [price, setPrice] = useState("")
    const [title, setTitle] = useState("")
    const [error , seterror] = useState("");
    
    async function handleAdd(){
        
        seterror("")
        try{ 
        const data = await GetProduct("/products/add",{
            method: "POST",
            headers:{
                "content-Type": "application/json"
            },
            body: JSON.stringify({
                title,
                price: Number(price)
            })
        })
        onCreateProduct(data)
          console.log(data)
         }
         catch(error){
            seterror(error.message)
         }
    }
    


    return(
        <>
        <input type="text"  value={title}
         onChange={(e) => setTitle(e.target.value)} />

        <input type="text"  value={price} 
        onChange={(e) => setPrice(e.target.value)} />
        <button onClick={handleAdd} >add product</button>
        {error && {error}}

        

        </>
    )
}
export default CrudeCreateProduct;