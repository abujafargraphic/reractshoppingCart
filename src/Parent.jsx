
import { useState, useCallback } from "react";
import Child from "./child";

function Parent() {
  const [count, setCount] = useState(0);

  console.log("Parent rendered");

  const handleClick = useCallback(() => {
    console.log("Child button clicked");
  }, []);

  return (
    <>
      <h2>Count: {count}</h2>

      <button onClick={() => setCount(prev => prev + 1)}>
        Increase Count
      </button>

      <Child onClick={handleClick} />
    </>
  );
}

export default Parent;
