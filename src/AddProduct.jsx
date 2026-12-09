 import { Outlet } from "react-router";
 
 function AddProduct() {
  return (
    <>
      <h3>Add New Product</h3>
      <p>This is the Add Product page.</p>

      <Outlet/>
    </>
  );
}

export default AddProduct;