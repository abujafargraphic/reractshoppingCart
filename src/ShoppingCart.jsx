import { useState, useEffect} from "react";


function ShoppingCart(){
     
    const [shop, Setshop] = useState(() => {
     const savedproduct = localStorage.getItem("myproduct");
     return savedproduct ? JSON.parse(savedproduct) : [];
    })
    
    useEffect(() => {
    localStorage.setItem("myproduct", JSON.stringify(shop))
    } , [shop])

    const [image, Setimage] = useState("");
    const [price, Setprice] = useState("")
    const [name, Setname] = useState("")
   const [shopid, Setshopid] = useState(null)
    function addShopping(e){
      e.preventDefault()
        const myshop = {
            id: Date.now(),
            image:image,
            name:name,
            price:price
        };
        
        if(shopid !== null){
            Setshop(prev => prev.map( item => item.id === shopid ? 
                {...item, name:name, price:price, image:image} : item
            )) 
        } else{ 
          Setshop(prev => [...prev, myshop])
        }
     Setname("")
                Setprice("")
                Setimage("")
    };

    function deleteShop(id){
        Setshop(prev => prev.filter(item => item.id !== id))
    }
  return(
    <>
    <form onSubmit={addShopping}> 
     <input
  type="file"
  accept="image/*"
  onChange={e => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();

      reader.onload = () => {
        Setimage(reader.result);
      };

      reader.readAsDataURL(file);
    }
  }}
/>
     <input value={name} type="text" placeholder="name" onChange={ e =>
        Setname(e.target.value)}/>
      <input value={price} type="number" min={1} placeholder="price" onChange={ e =>
        Setprice( e.target.value)}/>
     
      <button type="submit">submit</button>
     </form>
     {
        shop.map(item => 
            <div key={item.id}  alt={item.name}
            width="30"
            height="30">
             <img src={item.image}/>
             <span>{item.name}</span>
             <span>{item.price}</span>
             <button onClick={() => deleteShop(item.id)}>delete</button>
             <button onClick={() => {
                Setname(item.name)
                Setprice(item.price)
                Setimage(item.image)
                Setshopid(item.id)
             }}>edit</button>

           </div>
        )
     } 
     <span>{shop.length}</span>
    </>
  )
}

export default ShoppingCart;