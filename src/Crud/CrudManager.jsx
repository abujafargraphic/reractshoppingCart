import { GetProduct } from "./CrudApi"
import { useEffect, useState } from "react"
import CrudeCreateProduct from "./CrudeCreateProduct";
import CrudeRepititive from "./CrudRepetitive";
function CrudeManager(){
    const [Product, setProduct] = useState([]);
    const [loading, setLoading] = useState(true);
    const [Error, setError] = useState("");

     
    useEffect(() => {
       async function displayProduct(){
        setLoading(true)

        try{
            const data = await GetProduct("/products")
            setProduct(data.products)
            console.log(data.products)
        } catch(Error){
          setError(Error.message)
        } 
        finally{
            setLoading(false)
        }

       }

       displayProduct()
    },[])
    
    function addMoreProduct(moreProduct){
        setProduct( (item) => [
            {...moreProduct, isLocal:true}, 
            ...item
        ])
    }

    return(
        <>
        <h2>CRUD MANAGER</h2>
        {loading && <span>Product is loading</span> }
        {Error && <span>{Error}</span> }
         
          <CrudeCreateProduct onCreateProduct={addMoreProduct}/>
          {!loading && !Error}( 
      <CrudeRepititive Product={Product} 
         setProduct={setProduct}/>
          )
        
        </>
    )
}
export default CrudeManager;