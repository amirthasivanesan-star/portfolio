import "./Project.css";

function Project() {
  return (
    <section className="project">
      <h2>My Projects</h2>

      <div className="project-container">

        <div className="project-card">
          <h3>Portfolio Website</h3>
          <p>
            A personal portfolio website created using React, HTML and CSS.
          </p>
        </div>

        <div className="project-card">
          <h3>AI Based FootPrint</h3>
          <p>
            Smart door unlocking using AI and footprint recognition.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Project;