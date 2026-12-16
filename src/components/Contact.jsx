import { useState } from "react";
import { profile } from "../data";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please fill in all the fields.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    // opens the visitor's email app with the message ready to send
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section">
      <h2 className="section-title">Contact</h2>
      <div className="contact-grid">
        <div>
          <p>I'm looking for an entry-level Java Full Stack Developer role. Feel free to reach out.</p>
          <p><b>Email:</b> <a href={`mailto:${profile.email}`}>{profile.email}</a></p>
          <p><b>Location:</b> {profile.location}</p>
          <p>
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            {" · "}
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </p>
        </div>

        <form className="card contact-form" onSubmit={handleSubmit} noValidate>
          <input name="name" placeholder="Your name" value={form.name} onChange={handleChange} />
          <input name="email" type="email" placeholder="Your email" value={form.email} onChange={handleChange} />
          <textarea name="message" rows="4" placeholder="Your message" value={form.message} onChange={handleChange} />
          {error && <p className="error">{error}</p>}
          <button className="btn primary" type="submit">Send message</button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
