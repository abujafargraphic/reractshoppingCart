import { useState } from "react";
import { GetProduct } from "./CrudApi";

function CrudeRepititive({Product, setProduct}){
 const [error, setError]  = useState("");   
 const [editprice, setEditPrice] = useState("")
 const [edittitle, setEditTitle] = useState("")
  const [editingProduct, setEditingProduct] = useState(null);
  

  async function updateList() {
    if (!editingProduct) return;


    if (editingProduct.isLocal) {

        setProduct(prev => prev.map(item =>
            item.id === editingProduct.id
                ? {
                    ...item,
                    title: edittitle,
                    price: Number(editprice)
                }
                : item
        ));

        return;
    }

    try {
        const newProduct = await GetProduct(
            `/products/${editingProduct.id}`,
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    price: Number(editprice),
                    title: edittitle
                })
            }
        );

        console.log(newProduct);

        setProduct(prev => prev.map(item =>
            item.id === editingProduct.id
                ? { ...item, ...newProduct }
                : item
        ));

    } catch (error) {
        setError(error.message);
    }
}





    async function deleteProduct(id){

    const findItem = Product.find(item => item.id === id )

    if(findItem.isLocal){
      setProduct( (prev) =>  prev.filter( item  => item.id !== id ) )
        return
    }
    try{ 
     await GetProduct(`/products/${id}` , {
        method:"DELETE"
     })
      setProduct( (prev) =>  prev.filter( item  => item.id !== id ) )
    } catch(error){
        setError(error.message)
    }
   } 

    return(
        <>
        {
            Product.map(item => 
                <div key={item.id}>
                    <p>{item.title}</p>
                    <p>{item.price}</p>
                    <button onClick={ () => deleteProduct(item.id)}>delete</button>
                    <button onClick={() =>
                         { setEditingProduct(item)
                            setEditPrice(item.price)
                            setEditTitle(item.title)

                         }}>Edit</button>

                </div>

                
            )
        }
           
           <input type="text" value={edittitle} onChange={(e) => 
                 setEditTitle(e.target.value)}/>
           <input type="text" value={editprice} onChange={(e) => 
                 setEditPrice(e.target.value)}/>
                 <button onClick={ () => updateList()}>update</button>
        </>
    )
}

export default CrudeRepititive;


    