import './App.css';

function App() {
  return (
    <div className="container">
      <header>
        <h1>MY PORTFOLIO</h1>
        <h2>Bhavani Punyamanthula</h2>
        <p>2nd Year CSE Student | AI & ML Enthusiast | Front-End Developer</p>
      </header>

      <section className="about">
        <h2>About Me</h2>
        <p>
          I love coding, problem-solving, and building interactive web applications. My goal is to
          become a full-stack developer with a focus on AI-powered projects.
        </p>
      </section>

      <section className="projects">
        <h2>Projects</h2>
        <div className="project-list">
          <div className="project-card">Portfolio Website</div>
          <div className="project-card">Smart Footwear for Blind People</div>
          <div className="project-card">3D Virtual Tour Experiment</div>
        </div>
      </section>

      <footer>
        <p>© 2025 Bhavani Punyamanthula</p>
      </footer>
    </div>
  );
}

export default App;
