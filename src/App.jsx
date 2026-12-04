import { useState , useEffect} from 'react';
import { CartContext } from './CartContext';
import './App.css';
import Cart from './Cart';
import Store from './Store';
import Items from './Items';
import Form from './Form';
import Product from './Product';
import { bookContext } from './BookContext';
import ShoppingCart from './ShoppingCart';
import Counter from './Counter';
import Quantity from './Quantity';
import ProductManager from './ProductManager';
import ReducerForm from './ReducerForm';
import Useref from './Useref';
import Refname from './Refname';
import RenderCounter from './RenderCounter';
function App() {
      const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem("carts");

        return savedCart ? JSON.parse(savedCart) : [];
    });

    useEffect(() => {
        localStorage.setItem("carts", JSON.stringify(cart));
    }, [cart]);

    const [book, Setbook] = useState(() => {
      const savedBook = localStorage.getItem("books")
      return savedBook ? JSON.parse(savedBook): [];
    })


    useEffect(() => {
     localStorage.setItem("books", JSON.stringify(book))
    },[book])
  return(
    <> 
    <bookContext.Provider value={{book, Setbook}}> 
    <CartContext.Provider value={{cart, setCart}}>
  <h1>My React Practice</h1>
  <Cart/>
  <Product/>
</CartContext.Provider>
{/*<Book/>*/}
<Store/>
</bookContext.Provider>
<Items/>
<Form/>
<ShoppingCart/>
<Counter/>
<Quantity/>
<ProductManager/>
<ReducerForm/>
<Useref/>
<Refname/>
<RenderCounter/>
  </>
  )
}

export default App;
