import { useContext , useState} from "react";
import { ProductsContext } from "../context/ProductsContext";

function ProductFrm(){
    const { addProduct } = useContext(ProductsContext);
    const [name, Setname] = useState("")
    
    return(
        <>
        <input type="text" value={name} onChange={(e) => 
            Setname(e.target.value)}/>
            <button onClick={() => {  addProduct(name)
                                   Setname("")}
            }>add items</button>
        </>
    )
}

export default ProductFrm;