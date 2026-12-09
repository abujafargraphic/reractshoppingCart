
import { Outlet, NavLink } from "react-router";

function Dashboard() {
  return (
    <>
      <h1>My Dashboard</h1>

      <nav>
        <NavLink to="/dashboard">Overview</NavLink>
        <NavLink to="products">Products</NavLink>
        <NavLink to="customers">Customers</NavLink>
      </nav>
     <Outlet/>
    </>
  );
}

export default Dashboard;
