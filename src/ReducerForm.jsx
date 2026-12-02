import { useReducer, useState, useEffect} from "react";



function ReducerForm(){
    const [products, dispatch] = useReducer(
    reducer,
    [],
    (initialState) => {
        const savedProducts = localStorage.getItem("products");

        return savedProducts
            ? JSON.parse(savedProducts)
            : initialState;
    }
);

    useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
}, [products]);

const [name, Setname] = useState("");
const [price, Setprice] = useState("");
const [editId, SeteditId] = useState(null);
   

    function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !price) return;
       
    const product = {
        id: Date.now(),
        name: name,
        price: Number(price)
    };

    if(editId !== null){
         dispatch({
        type: "update",
        id: editId,
        name: name,
        price: Number(price)
    });
    } else{
       dispatch({
    type: "add",
    product: product
});
    }

   
    Setname("");
    Setprice("");
    SeteditId(null);
}; 

 function reducer(state, action) {
    if (action.type === "add") {
        return [...state, action.product];
    }
   if (action.type === "delete"){
    return state.filter(item => item.id !== action.id)
   }
   if(action.type === "update"){
    return state.map(item => item.id === action.id ?
        {...item, name:action.name, price:action.price}:
        item
    )
   }
    return state;
};

  function handleEdit(item) {
    Setname(item.name);
    Setprice(String(item.price));
    SeteditId(item.id);
}
   
    return(
        <>
        <form onSubmit={handleSubmit}>
            <input type="text" value={name} placeholder="name" onChange={ (e) => Setname(e.target.value)}/>
            <input type="number" min={1} value={price}
             placeholder="price" onChange={ (e) => Setprice(e.target.value)}/>
             <button type="submit" >
                    {editId !== null ? "Update Product" : "Add Product"}

             </button>

        </form>
        {
            products.map(item => (
                <div key={item.id}>
                 <span>{item.name}</span>
                 <span>{item.price}</span>
                 <button onClick={() => dispatch({type:"delete", id:item.id})}>delete item</button>
                <button onClick={() => handleEdit(item)}>
    Edit item
</button>

                </div>
            ))
        }
        
        </>
    )
}

export default ReducerForm;