import { createContext, useEffect, useState } from "react";

export const StoreCartContext = createContext();

function StoreCartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const myCart = localStorage.getItem("carts")
    return myCart ? JSON.parse(myCart) : []
  });

  useEffect(() => {
    localStorage.setItem("carts", JSON.stringify(cart))
  }, [cart])
function addToCart(product) {
  setCart(prev => {
    const existingProduct = prev.find(
      item => item.id === product.id
    );

    if (existingProduct) {
      return prev.map(item =>
        item.id === product.id
          ? { ...item, quantity: (item.quantity || 1) + 1 }
          : item
      );
    }

    return [...prev, { ...product, quantity: 1 }];
  });
};

function updateQuantity(id, amount) {
  setCart(prev =>
    prev.map(item =>
      item.id === id
        ? { ...item, quantity: Math.max(1, item.quantity + amount) }
        : item
    )
  );

};

 function removeFromCart(id) {
  setCart(prev =>
    prev.filter(item => item.id !== id)
  );
};



  return (
    <StoreCartContext.Provider
      value={{ cart,
         setCart,
          addToCart,
           updateQuantity,
           removeFromCart,
           
         }}
    >
      {children}
    </StoreCartContext.Provider>
  );
}

export default StoreCartProvider;