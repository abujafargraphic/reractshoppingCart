import { createContext, useState } from "react";

export const ProductsContext = createContext();

function ProductsProvider({ children }) {

    const [products, setProducts] = useState([]);

    function addProduct(name) {
        const myList = {
            id: Date.now(),
            name,
            price: 40
        };

        setProducts(prev => [...prev, myList]);
    }
  
    return (
    <ProductsContext.Provider value={{ products, addProduct }}>
        {children}
    </ProductsContext.Provider>
);
}

export default ProductsProvider;