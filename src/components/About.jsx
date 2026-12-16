import { profile, experience } from "../data";

function About() {
  return (
    <section id="about" className="section hero">
      <p className="eyebrow">{profile.role} · open to entry-level roles</p>
      <h1>{profile.name}</h1>
      <h2 className="tagline">{profile.tagline}</h2>
      <p className="about-text">{profile.about}</p>

      <div className="hero-buttons">
        <a className="btn primary" href="#projects">See my projects</a>
        <a className="btn" href={profile.resume} target="_blank" rel="noreferrer">Resume</a>
        <a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
      </div>

      <div className="experience card">
        <h3>{experience.title}</h3>
        <p className="muted">{experience.company} · {experience.period}</p>
        <ul>
          {experience.points.map((point) => <li key={point}>{point}</li>)}
        </ul>
      </div>
    </section>
  );
}

export default About;
