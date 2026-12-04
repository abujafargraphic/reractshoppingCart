import { useState, useRef } from "react";

function Refname() {
  const [name, setName] = useState("Ali");
  const [previousName, setPreviousName] = useState("");

  const lastName = useRef("Ali");

  function handleBlur() {
    if (name !== lastName.current) {
      setPreviousName(lastName.current);
      lastName.current = name;
    }
  }

  return (
    <>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        onBlur={handleBlur}
      />

      <p>Current name: {name}</p>
      <p>Previous name: {previousName}</p>
    </>
  );
}

export default Refname;