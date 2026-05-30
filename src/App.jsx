import { useState, use, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";
import Skills from "./components/Skills";
import ContactForm from "./components/ContactForm";
import Home from "./pages/Home";
import Contacts from "./pages/Contacts";
import Projects from "./pages/Projects";
import About from "./pages/About";
import Hero from "./pages/Hero";

function App() {
  const [count, setCount] = useState(0);
  const [showSkills, setShowSkills] = useState(false);
  const [users, setUsers] = useState([]);
  const [darkMode, setDarkmode] = useState(false);
  useEffect(() => {
    console.log("Count Increasedfrom useEffect: ", count);
  }, [count]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => setUsers(data));
  }, []);
  function handleIncrease() {
    setCount(count + 1);
  }
  function ResetZero() {
    setCount(0);
  }
  function SkillsHideShow() {
    setShowSkills(!showSkills);
  }
  return (
    <>
      <div className={darkMode ? "dark" : "light"}>
        <Navbar
          name="AbbasAli"
          about="I am a passionate software engineer with expertise in building modern web applications."
          darkMode={darkMode}
          setDarkmode={setDarkmode}
        />
        <Hero />
        <Skills />
        <Projects />
        <About />
      </div>
    </>
  );
}

export default App;
