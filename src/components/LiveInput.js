import React, { useState } from "react";
export default function LiveInput() {
const [text, setText] = useState("");
return (
<div className="live-input">
<input
type="text"
value={text}
onChange={(e) => setText(e.target.value)}
placeholder="Type something..."
/>
<p>You typed: {text}</p>
</div>
);
}