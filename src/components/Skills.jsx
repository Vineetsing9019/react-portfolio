import { skills } from "../data";

function Skills() {
  return (
    <section id="skills" className="section">
      <h2 className="section-title">Skills</h2>
      <div className="skill-grid">
        {skills.map((skill) => (
          <div className="card skill" key={skill.group}>
            <h3>{skill.group}</h3>
            <div className="tags">
              {skill.items.map((item) => <span key={item} className="tag">{item}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
