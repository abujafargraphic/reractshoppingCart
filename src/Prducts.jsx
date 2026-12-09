
 import { Outlet, NavLink } from "react-router";
function Prducts(){
    const products = [
  { id: 1, name: "Book", price: 50 },
  { id: 2, name: "Bag", price: 100 },
  { id: 3, name: "Pen", price: 20 }
];
    return(
        <>
        <span>product</span>
        <NavLink to="AddProduct">add product</NavLink>
        <NavLink to="EditProduct">Edit product</NavLink>


         <Outlet/>
        </>
         

    )
}

export default Prducts;