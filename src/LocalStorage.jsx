import { useState, useEffect } from "react";

export default function useLocalStorage(key, initialValue) {
 const [products, Setproducts] = useState( () => {
   const savedProducts = localStorage.getItem(key)  
    return savedProducts ? 
    JSON.parse(savedProducts)
     : initialValue
    }
 );

 
useEffect(() => {
 localStorage.setItem(key, JSON.stringify(products))
}, [key, products])

return [products, Setproducts];
}
