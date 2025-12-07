import React, { useState } from "react";
export default function AddFruit() {
const [fruits, setFruits] = useState(["Apple", "Banana"]);
const [newFruit, setNewFruit] = useState("");


const addFruit = () => {
if (newFruit.trim() !== "") {
setFruits([...fruits, newFruit]);
setNewFruit("");
}
};


return (
<div className="add-fruit">
<input
type="text"
value={newFruit}
onChange={(e) => setNewFruit(e.target.value)}
placeholder="Add a fruit"
/>
<button onClick={addFruit}>Add</button>


<ul>
{fruits.map((f, index) => (
<li key={index}>{f}</li>
))}
</ul>
</div>
);
}