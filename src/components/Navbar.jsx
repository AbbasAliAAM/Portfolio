function Navbar({ name, skills, about }) {
  return (
    //   <nav className="navbar">
    //     <h2>AbbasAli Portfolio</h2>
    //     <p>Software Engineer</p>
    //   </nav>
    <nav className="navbar">
      {/* <h2>My name is  : {name}</h2> */}
      {/* <p>{about}</p> */}
      <ul className="nav-links">
        <li>
          <a href="#home">Home</a>
        </li>

        <li>
          <a href="#skills">Skills</a>
        </li>

        <li>
          <a href="#projects">Projects</a>
        </li>

        <li>
          <a href="#about">About</a>
        </li>
      </ul>
    </nav>
  );
}
export default Navbar;
