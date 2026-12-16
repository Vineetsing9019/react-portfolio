import { profile, certificates, education } from "../data";

function Resume() {
  return (
    <section id="resume" className="section">
      <h2 className="section-title">Resume</h2>

      <div className="resume-grid">
        <div className="card">
          <h3>Education</h3>
          <ul className="timeline">
            {education.map((e) => (
              <li key={e.title}>
                <span className="year">{e.year}</span>
                <div>
                  <b>{e.title}</b>
                  <p className="muted">{e.place}</p>
                </div>
              </li>
            ))}
          </ul>
          <a className="btn primary" href={profile.resume} target="_blank" rel="noreferrer">
            Download resume (PDF)
          </a>
        </div>

        <div className="card">
          <h3>Certificates</h3>
          <div className="cert-grid">
            {certificates.map((c) => (
              <figure key={c.name}>
                <img src={c.image} alt={c.name} loading="lazy" width="300" height="212" />
                <figcaption>{c.name}<br /><span className="muted">I.T. Vedant · {c.date}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Resume;
