import React, { useState } from "react";
export default function ToggleText() {
const [show, setShow] = useState(true);
return (
<div className="toggle">
<button onClick={() => setShow(!show)}>Toggle Text</button>
{show && <p>This is some toggle text!</p>}
</div>
);
}