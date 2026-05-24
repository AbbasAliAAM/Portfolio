function Hero() {
  return (
    <div>
      <section className="hero" id="home">
        <div className="hero-left">
          <h3>Hello, I'm</h3>
          <h1>AbbasAli</h1>
          <h2>Full Stack Software Engineer</h2>
          <p>
            I build modern scalable web applications using React, Spring Boot
            and Cloud technologies.
          </p>
          <div className = "hero-buttons">
            <button className="primary-btn">View Projects</button>
            <button className="secondary-btn">Contact Me</button>
          </div>
        </div>
        <div className="hero-right">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2721/2721297.png"
            alt="developer"
          />
        </div>
      </section>
    </div>
  );
}
export default Hero;
