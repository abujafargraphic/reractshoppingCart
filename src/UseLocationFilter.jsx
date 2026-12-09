import { useLocation } from "react-router";
function UseLocationFilter(){

        const products = [
  { id: 1, name: "Book", price: 300 },
  { id: 2, name: "Bag", price: 800 },
  { id: 3, name: "Pen", price: 100 },
  { id: 4, name: "Shoes", price: 1200 },
  { id: 5, name: "Laptop", price: 500 }
];
    const location = useLocation();

    const params = new URLSearchParams(location.search);

const price = params.get("price");

const filteredProducts = price
  ? products.filter(item => item.price <= Number(price))
  : [];


    return(
        
  <>
    <h2>Filtered Products</h2>

    {filteredProducts.map(item => (
      <div key={item.id}>
        <span>{item.name}</span>
        {" - "}
        <span>{item.price}</span>
      </div>
    ))}
  </>
);
    
}

export default UseLocationFilter;