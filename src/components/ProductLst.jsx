
import { useContext} from "react";
import { ProductsContext } from "../context/ProductsContext";


function ProductLst(){
        const { products } = useContext(ProductsContext);
    
    return(
         <>
        {
            products.map(item => 
                <div key={item.id}>
                    <span>{item.name}</span>
                    <span>{item.price}</span>

                </div>
            )
        }
        </>
    )
}

export default ProductLst;