import { useMemo, useState } from "react";

  const products = [
        {   id: 1,
            name:"book",
            price:50
        },
         {  id: 2,
            name:"pen",
            price:20
        },
         {  id:3,
            name:"bag",
            price:30
        }
  ];
function Search(){
    const [serch, Setserch] = useState("");
  
    
   const result = useMemo( () => {
    return products.filter(item => item.name.toLowerCase().includes(serch.toLowerCase())
   );
   } , [products, serch])
  return(
    <>
    <input
  type="search"
  value={serch}
  onChange={(e) => Setserch(e.target.value)}

/>  
{
    result.map(item => 
        <div key={item.id}>
            <span>{item.name}</span>
            <span>{item.price}</span>

        </div>
    )
}
    </>
  )
}

export default Search;