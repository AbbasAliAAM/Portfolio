import { useState, use, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link} from "react-router-dom";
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
      {/* <BrowserRouter>
       <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/about">About</Link> |{" "}
        <Link to="/projects">Projects</Link> |{" "}
        <Link to="/contacts">Contacts</Link>
      </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="/projects" element={<Projects />} />
        </Routes>
      </BrowserRouter> */}
      <div>
        {/* <h1>Welcome to my Portfolio</h1> */}

        <Navbar
          name="AbbasAli"
          about="I am a passionate software engineer with expertise in building modern web applications."
        />
        <Hero/>
        <Skills />
        <Projects />
        <About />
        {/* <button onClick={SkillsHideShow}>
          {showSkills ? "Hide Skills" : "Show Skills"}
        </button>
        {showSkills ? <Skills /> : <h1>No Skills to Show</h1>}
        <ContactForm />
        <h2>{count}</h2>
        <button onClick={handleIncrease}>INCREASE</button>
        <br></br>
        <br></br>

        <button onClick={ResetZero}>RESET</button>
        <h2>Users from API:</h2>
        {users.map((user) => (
          <div>
            <p key={user.id}>{user.name}</p>
            <p key={user.id}> {user.email}</p>
          </div>
        ))} */}
      </div>
    </>
  );
}

export default App;
