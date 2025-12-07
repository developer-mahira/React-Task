import React from "react";
import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import WelcomeMessage from "./components/WelcomeMessage";
import Greeting from "./components/Greeting";
import Counter from "./components/Counter";
import ToggleText from "./components/ToggleText";
import LiveInput from "./components/LiveInput";
import FruitList from "./components/FruitList";
import AddFruit from "./components/AddFruit";
import LoginForm from "./components/LoginForm";


export default function App() {
return (
<div className="container">
<Header />
<WelcomeMessage />
<Greeting name="Mahira" />
<Counter />
<ToggleText />
<LiveInput />
<FruitList />
<AddFruit />
<LoginForm />
<Footer />
</div>
);
}