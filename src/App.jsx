 
 import { BrowserRouter, Routes, Route, NavLink } from "react-router";
import About from "./About";
import Products from "./Products";
import Homes from "./Homes";
import ProductDetails from "./ProductDetails";
function App() {
  return (
    <BrowserRouter>
    <nav>
      <NavLink
  to="/about"
  style={({ isActive }) => ({
    color: isActive ? "red" : "black"
  })}
>
  About
</NavLink>

 <NavLink
  to="/products"
  style={({ isActive }) => ({
    color: isActive ? "blue" : "darkgrey"
  })}
>
  Products
</NavLink>

 <NavLink
  to="/"
  style={({ isActive }) => ({
    color: isActive ? "darkGreen" : "grey"
  })}
>
  Homes
</NavLink>



    </nav>
      <Routes>
        <Route path="/" element={<Homes />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route
  path="/products/:id"
  element={<ProductDetails />}
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
 
 
 
 /* import { useState , useEffect} from 'react';
 import ProductFrm from './components/ProductFrm';
import ProductLst from './components/ProductLst';
import ReducerProductsProvider from './context/ReducerProductsContext';
import ReducerAddProducts from './components/ReducerAddProducts';
import ReducerProductsList from './components/ReducerProductsList';
 import ReducerDeleteProducts from './components/ReducerDeleteProducts';
import ReducerEditProduct from './components/ReducerEditProduct';
import { BrowserRouter, Routes, Route } from "react-router";
import About from './About';
import Products from './Products';
import Homes from './Homes';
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

    const [products, Setproducts] = useState([])
     

     function addProduct(name){
      const newProduct = {
      id: Date.now(),
      name: name,
      price: 30
     };

      Setproducts(prev => [...prev, newProduct])
     }
  return(
    <> 
  <h1>My React Practice</h1>
 

<ProductFrm />
<ProductLst />
 <ReducerProductsProvider>
  <ReducerAddProducts/>
  <ReducerProductsList/>
  <ReducerDeleteProducts/>
 <ReducerEditProduct/>

 </ReducerProductsProvider>

 <BrowserRouter>
 <Routes>
  <Route path="/"  element={<Homes/>}/>

  <Route path="/About"  element={<About/>}/>
  <Route path="/Products"  element={<Products/>}/>

 </Routes>
  </BrowserRouter>
  </>
  )
}

export default App;
*/
