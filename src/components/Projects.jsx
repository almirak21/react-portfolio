import deepfake from "../assets/certificates/aws-genai.png";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <h2 className="section-title">Projects</h2>

      <div className="project-card">
        <img src={deepfake} loading="lazy" />
        <h3>Deepfake Video Detection</h3>
        <p>
          AI system using CNNs to identify fake videos by analyzing facial
          inconsistencies.
        </p>
        <div className="badges">
          <span className="badge ai">AI</span>
          <span className="badge ml">Deep Learning</span>
        </div>
      </div>
    </section>
  );
}
