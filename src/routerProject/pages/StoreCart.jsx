import { useContext } from "react";
import { StoreCartContext } from "./StoreCartContext";

function StoreCart() {
  const { cart, updateQuantity, removeFromCart } = useContext(StoreCartContext);
   const total = cart.reduce(
  (sum, item) => sum + item.price * item.quantity,
  0
);
  return (
    <>
      <h1>My Shopping Cart</h1>
      <p>Items in cart: {cart.length}</p>

      { 
      cart.length === 0 ? (
  <h2>Your cart is empty.</h2>
) :
       cart.map(item => (
  <div key={item.id}>
    <h3>{item.name}</h3>
    <p>Price: ₦{item.price}</p>
    <h3> quantity:{item.quantity}</h3>
    <h3> quantity price: {item.price * item.quantity}</h3>



    <button onClick={() => updateQuantity(item.id, -1)}>
  -
</button>

<button onClick={() => updateQuantity(item.id, 1)}>
  +
</button>

<button onClick={() => removeFromCart(item.id)}>
  Remove
</button>

  </div>
))}

{cart.length > 0 && (
  <h2>Total: ₦{total.toLocaleString()}</h2>
)}
 
    </>
  );
}

export default StoreCart;