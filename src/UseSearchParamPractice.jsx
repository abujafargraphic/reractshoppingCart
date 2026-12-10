import { useSearchParams } from "react-router";

function UseSearchParamsPractice() {
  const [searchParams, setSearchParams] = useSearchParams();
   const category = searchParams.get("category");
  return (
    <>
      <h2>Search Params Practice</h2>
      <button onClick={() => setSearchParams({ category: "shoes" })}>
  Show Shoes
</button>

<button onClick={() => setSearchParams({ category: "books" })}>
  Show Books
</button>
<h3>Selected Category: {category}</h3>
    </>
  );
}

export default UseSearchParamsPractice;