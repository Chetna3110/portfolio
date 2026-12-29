import { useEffect, useState } from "react";
import { me, projects, skills } from "./data.js";
import { experience, certifications } from "./journey.js";

// Write your introduction here
const intro = "I build full-stack applications and AI-powered solutions, combining thoughtful design with practical engineering to solve real-world problems.";


function Clock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  return <span>{now.toLocaleTimeString("en-US", { timeZone: "Asia/Kolkata" })}, IST</span>;
}

function Slides({ title, images }) {
  const [at, setAt] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(() => setAt((at + 1) % images.length), 3500);
    return () => clearTimeout(timer);
  }, [at, paused, images.length]);
  return (
    <div className="shot slides" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {images.map((src, i) => (
        <img key={src} src={src} alt={`${title} screen ${i + 1}`} className={i === at ? "on" : ""} onClick={() => setAt((at + 1) % images.length)} />
      ))}
      <div className="dots">
        {images.map((src, i) => <button key={src} className={i === at ? "on" : ""} aria-label={`Show image ${i + 1}`} onClick={() => setAt(i)} />)}
      </div>
    </div>
  );
}

export default function App() {
  const [resume, setResume] = useState(false);
  useEffect(() => {
    const close = (e) => e.key === "Escape" && setResume(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  useEffect(() => {
    const seen = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("show")),
      { threshold: 0.08 }
    );
    document.querySelectorAll(".fade").forEach((el) => seen.observe(el));
    return () => seen.disconnect();
  }, []);

  const send = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const body = `${f.get("message")}\n\n${f.get("name")} (${f.get("email")})`;
    window.location.href = `mailto:${me.email}?subject=Hello from your portfolio&body=${encodeURIComponent(body)}`;
  };

  return (
    <>
      <div className="backdrop" aria-hidden="true"><i /><i /><i /></div>

      <nav>
        {["home", "about", "skills", "journey", "work", "contact"].map((id) => <a key={id} href={`#${id}`}>{id}</a>)}
      </nav>

      <header id="home">
        <div>
          <h1>Hi, I’m {me.name}</h1>
          <h2 className="grad">Full-Stack Developer.</h2>
          <p>{intro}</p>
          <a className="btn" href="#contact">Contact</a>
          <button className="btn outline" onClick={() => setResume(true)}>Résumé</button>
        </div>
        <div className="portrait">
          {me.photo ? <img src={me.photo} alt={me.name} /> : <span>{me.name[0]}</span>}
        </div>
      </header>

      <main>
        <section id="about" className="fade">
          <div className="about-text">
            <h2 className="title grad">About</h2>
            <p>I'm Chetna, a Computer Science student specializing in AI and Machine Learning, with a strong interest in full-stack development. I enjoy understanding how things work, exploring new technologies and turning ideas into practical solutions. I believe in learning by building, and I care as much about how a product feels to use as how well it works.</p>
          </div>
          <div className="orb"><i /><i /><i /><b>{["build", "design", "learn"].map((w) => <em key={w}>{w}</em>)}</b></div>
        </section>

        <section id="skills" className="fade">
          <h2 className="title">Build <span>•</span> Design <span>•</span> Learn</h2>
          {skills.map((group, row) => {
            const [label, ...items] = [group].flat(Infinity);
            const list = items.length ? items : [label];
            // repeat short rows so they fill a wide screen
            const half = Array(Math.ceil(12 / list.length)).fill(list).flat();
            return (
              <div key={row}>
                {items.length > 0 && <small className="label">{label}</small>}
                <div className={row % 2 ? "row reverse" : "row"}>
                  <div>{[...half, ...half].map((x, n) => <span key={n} aria-hidden={n >= list.length}>{x}</span>)}</div>
                </div>
              </div>
            );
          })}
        </section>

        <section id="journey" className="fade">
          <h2 className="title grad">My Journey</h2>
          <div className="journey">
            {[["Experience & Education", experience], ["Certifications", certifications]].map(([heading, list]) => (
              <div key={heading}>
                <h3>{heading}</h3>
                <ol>
                  {list.map((x, n) => (
                    <li key={n}>
                      <small>{x.date}</small>
                      <h4>{x.title}</h4>
                      <p>{x.place}</p>
                      {x.desc && <p>{x.desc}</p>}
                      {x.url && <a href={x.url} target="_blank" rel="noreferrer">View certificate ↗</a>}
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </section>

        <section id="work">
          <div className="center fade">
            <h2 className="title grad">Recent Work</h2>
            <p>A collection of projects I’ve worked on.</p>
          </div>
          {projects.map((p) => (
            <article className="project fade" key={p.title}>
              <div className="text">
                <small>Featured Project</small>
                <h3>{p.title}</h3>
                <p className="glass">{p.desc}</p>
                <span>{p.tech}</span>
                {p.url && <a href={p.url} target="_blank" rel="noreferrer">Visit project ↗</a>}
              </div>
              {p.slides ? (
                <Slides title={p.title} images={p.slides} />
              ) : p.images ? (
                <div className="shot cards">
                  {p.images.map((src, i) => <img key={src} src={src} alt={`${p.title} screen ${i + 1}`} />)}
                </div>
              ) : (
                <div className="shot">
                  {p.image ? <img src={p.image} alt={p.title} /> : <b>{p.title}</b>}
                </div>
              )}
            </article>
          ))}
        </section>

        <section id="contact" className="fade">
          <h2 className="title grad center">Contact</h2>
          <div className="contact">
            <div>
              <h3>Drop me a message</h3>
              <p>Open to internships, collaborations and good ideas.</p>
              {me.email && <p><a href={`mailto:${me.email}`}>{me.email}</a></p>}
            </div>
            <form className="glass" onSubmit={send}>
              <label>Name<input name="name" required /></label>
              <label>Email<input name="email" type="email" required /></label>
              <label>Message<textarea name="message" rows="4" required /></label>
              <button className="btn">Send message</button>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div>
          <h4>Menu</h4>
          {["home", "about", "skills", "journey", "work", "contact"].map((id) => <a key={id} href={`#${id}`}>{id}</a>)}
        </div>
        <div>
          <h4>Socials</h4>
          {[["LinkedIn", me.linkedin], ["GitHub", me.github], ["Instagram", me.instagram], ["Twitter", me.twitter]]
            .filter(([, url]) => url)
            .map(([label, url]) => <a key={label} href={url} target="_blank" rel="noreferrer">{label}</a>)}
        </div>
        <div className="time">
          <small>LOCAL TIME</small>
          <Clock />
          <p>© {new Date().getFullYear()} All rights reserved.</p>
        </div>
      </footer>

      {resume && (
        <div className="modal" onClick={() => setResume(false)}>
          <div className="modal-box" role="dialog" aria-label="Résumé" onClick={(e) => e.stopPropagation()}>
            <iframe src="/resume.pdf#toolbar=0" title="Résumé preview" />
            <div className="modal-side">
              <a className="btn" href="/resume.pdf" download="Chetna-Bharti-Resume.pdf">Download</a>
              <a className="btn outline" href="/resume.pdf" target="_blank" rel="noreferrer">Full screen</a>
              <button className="btn outline" onClick={() => setResume(false)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}