import { BrowserRouter, Routes, Route, NavLink } from "react-router";
import Home from "./pages/Home";
import StoreProducts from "./pages/StoreProducts";
import StoreProductDetails from "./pages/StoreProductDetails";
import StoreNotFound from "./pages/StoreNotFound";
function RouterProjectApp() {
  return (
    <BrowserRouter>
      <nav>
        <NavLink to="/">Home</NavLink>{" "}
        <NavLink to="/store-products">Products</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/store-products" element={<StoreProducts />} />
        <Route
               path="/store-products/:id"
               element={<StoreProductDetails />}
                />
       <Route path="*" element={<StoreNotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default RouterProjectApp;