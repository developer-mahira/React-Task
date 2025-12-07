import React from "react";
export default function FruitList() {
const fruits = ["Apple", "Banana", "Mango", "Orange"];
return (
<ul className="fruit-list">
{fruits.map((fruit, index) => (
<li key={index}>{fruit}</li>
))}
</ul>
);
}