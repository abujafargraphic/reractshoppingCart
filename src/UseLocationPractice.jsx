import { useLocation } from "react-router";

function UseLocationPractice() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);

const category = params.get("category");
const price = params.get("price");

  return (
    <>
      <h2>Current Location</h2>

      <p>Pathname: {location.pathname}</p>
      <p>Search: {location.search}</p>
      <p>Hash: {location.hash}</p>
      <p>Category: {category}</p>
<p>Price: {price}</p>
    </>
  );
}

export default UseLocationPractice;