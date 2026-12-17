import { BrowserRouter, Routes, Route, NavLink } from "react-router";
import Home from "./pages/Home";
import StoreProducts from "./pages/StoreProducts";
import StoreProductDetails from "./pages/StoreProductDetails";
import StoreNotFound from "./pages/StoreNotFound";
import StoreCartProvider from "./pages/StoreCartContext";
import StoreCart from "./pages/StoreCart";
import ApiPagination from "../ApiPagination";
import ApiSearch from "../ApiSearch";
import ApiFilterSort from "../ApiFilterSort";
import RaceConditionPractice from "../RaceConditionPractice";
import SafeProductsPractice from "../SafeProductsPractice";
import ReusableProducts from "../Component/ReusableProducts";
import CreateProduct from "../Component/CreateProduct";
function RouterProjectApp() {
  return (
    <> 
    <BrowserRouter>
     <StoreCartProvider> 

      <nav>
        <NavLink to="/">Home</NavLink>{" "}
        <NavLink to="/store-products">Products</NavLink>
        <NavLink to="/cart">Cart</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/store-products" element={<StoreProducts />} />
        <Route
               path="/store-products/:id"
               element={<StoreProductDetails />}
                />
       <Route path="/cart" element={<StoreCart />} />

       <Route path="*" element={<StoreNotFound />} />

      </Routes>
     </StoreCartProvider>

    </BrowserRouter>
    <ApiPagination/>
    <ApiSearch/>
    <ApiFilterSort/>
    <RaceConditionPractice/>
    <SafeProductsPractice/>
    <ReusableProducts/>
    <CreateProduct/>
    </>

  );
}

export default RouterProjectApp;