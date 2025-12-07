import React, { useState } from "react";
export default function Counter() {
const [count, setCount] = useState(0);
return (
<div className="counter">
<h3>Counter: {count}</h3>
<button onClick={() => setCount(count + 1)}>Increase</button>
</div>
);
}