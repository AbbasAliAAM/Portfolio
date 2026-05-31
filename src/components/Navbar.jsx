import { useState, useEffect } from "react";

function Navbar({ name, skills, about, setDarkmode, darkMode }) {
  function toggleTheme() {
    darkMode ? setDarkmode(false) : setDarkmode(true);
  }

  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  useEffect(() => {
    // This is use to actively listen to my scrolls and get Id of each section so that it can dynamically highlist the navbar on its own
    function handleScroll() {
      const sections = ["home", "skills", "projects", "about"];

      sections.forEach((section) => {
        const element = document.getElementById(section);

        if (element) {

          
          const top = element.offsetTop - 150;

          const height = element.offsetHeight;

          if (window.scrollY >= top && window.scrollY < top + height) {
            setActiveSection(section);
          }
        }
      });
    }

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
      <nav className="navbar">
        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </div>

        <ul className={menuOpen ? "nav-links active" : "nav-links"}>
          <li className={activeSection === "home" ? "active" : ""}>
            <a href="#home">Home</a>
          </li>

          <li className={activeSection === "skills" ? "active" : ""}>
            <a href="#skills">Skills</a>
          </li>

          <li className={activeSection === "projects" ? "active" : ""}>
            <a href="#projects">Projects</a>
          </li>

          <li className={activeSection === "about" ? "active" : ""}>
            <a href="#about">About</a>
          </li>
        </ul>
        <button className="theme-btn" onClick={toggleTheme}>
          {darkMode ? "☀️" : "🌙"}
        </button>
      </nav>
  );
}
export default Navbar;
