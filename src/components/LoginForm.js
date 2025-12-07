import React, { useState } from "react";
export default function LoginForm() {
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [error, setError] = useState("");


const handleSubmit = (e) => {
e.preventDefault();
if (!email || !password) {
setError("All fields are required");
} else {
setError("");
alert("Form Submitted Successfully!");
}
};


return (
<form onSubmit={handleSubmit} className="login-form">
<input
type="email"
placeholder="Email"
value={email}
onChange={(e) => setEmail(e.target.value)}
/>
<input
type="password"
placeholder="Password"
value={password}
onChange={(e) => setPassword(e.target.value)}
/>
<button type="submit">Login</button>
{error && <p className="error">{error}</p>}
</form>
);
}