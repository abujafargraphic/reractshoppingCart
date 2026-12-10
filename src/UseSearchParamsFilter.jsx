import { useSearchParams } from "react-router";

function UseSearchParamsFilter() {
   const products = [
  { id: 1, name: "Book", category: "books", price: 300 },
  { id: 2, name: "Bag", category: "fashion", price: 800 },
  { id: 3, name: "Pen", category: "books", price: 100 },
  { id: 4, name: "Shoes", category: "fashion", price: 1200 },
  { id: 5, name: "Laptop", category: "electronics", price: 500 }
];
  const [searchParams, setSearchParams] = useSearchParams();

  const category = searchParams.get("category");
  const price = searchParams.get("price");
  const name = searchParams.get("name")

   const filterProduct = products.filter(item => 
    item.category === category && item.price <= Number(price) 
   );
  return (
    <>
      <h2>Product Filter</h2>

      <button onClick={() => setSearchParams({
  category: "books",
  price: "500"
})}>
  Books
</button>

<button onClick={() => setSearchParams({
  category: "fashion",
  price: "1000"
})}>
  Fashion
</button>
      {
        filterProduct.map(item => 
            <div key={item.id}>
                <span>{item.name}</span>
                <span>{item.price}</span>
                <span>{item.category}</span>


            </div>
            
        )
      }
      <span>Category: {category}</span>
    </>
  );
}

export default UseSearchParamsFilter;