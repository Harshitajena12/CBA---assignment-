import React, { useState } from "react";

function CartFunction() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Cart (useState)</h2>
      <p>Quantity: {count}</p>

      <button onClick={() => setCount(count + 1)}>+</button>

      <button onClick={() => {
        if (count > 0) setCount(count - 1);
      }}>
        -
      </button>

      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

export default CartFunction;
