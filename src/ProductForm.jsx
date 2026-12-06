import { useState } from "react";


function ProductForm({addProduct}){
    const [name, Setname] = useState("")
    
   
    return(
        <>
        <input type="text" value={name} onChange={(e) => 
            Setname(e.target.value)}/>
            <button onClick={() => {  addProduct(name)
                                   Setname("")}
            }>add products</button>
        </>
    )
}

export default ProductForm;