function About() {
  return (
    <main className="page-container">
      <section className="info-card">
        <p className="eyebrow">ABOUT SKYCAST</p>
        <h1>Weather information, simplified.</h1>

        <p>
          SkyCast is a responsive weather application designed to provide
          real-time weather information for cities around the world.
        </p>

        <h2>Built With</h2>

        <div className="tech-grid">
          <div className="tech-card">
            <h3>React</h3>
            <p>Builds the interactive user interface.</p>
          </div>

          <div className="tech-card">
            <h3>React Router</h3>
            <p>Enables navigation between application pages.</p>
          </div>

          <div className="tech-card">
            <h3>OpenWeatherMap</h3>
            <p>Provides live weather information through its API.</p>
          </div>

          <div className="tech-card">
            <h3>Local Storage</h3>
            <p>Remembers the user's preferred temperature unit.</p>
          </div>

          <div className="tech-card">
            <h3>CSS</h3>
            <p>Creates the responsive application design.</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default About;