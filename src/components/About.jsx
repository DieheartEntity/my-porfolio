function About() {
  return (
    <section id="about" className="hero">

      <div className="hero-text">

        <h4>Hello, I'm</h4>

        <h1>Yusuf Mujahid</h1>

        <h2>Frontend Developer</h2>

        <p>
          I build responsive and user-friendly web applications
          using React, JavaScript, HTML, CSS and Bootstrap.
        </p>

        <a href="#projects" className="btn">
          View Projects
        </a>

      </div>

      <div className="hero-image">

        <img
          src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&h=400&fit=crop&crop=faces"
          alt="Yusuf Mujahid"
          loading="lazy"
        />

      </div>

    </section>
  );
}

export default About;