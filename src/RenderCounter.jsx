import { useState, useRef } from "react";

function RenderCounter() {
  const [count, setCount] = useState(0);
  const renderCount = useRef(0);

  renderCount.current++;

  return (
    <>
      <h2>Count: {count}</h2>
      <p>Render count: {renderCount.current}</p>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </>
  );
}

export default RenderCounter;