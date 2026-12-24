import { useEffect } from "react";
import { me, projects, skills } from "./data.js";

// Write your introduction here
const intro = "I’m a student developer who builds responsive, friendly web apps with the MERN stack, and I’m now exploring Android.";

const socials = [["GitHub", me.github], ["LinkedIn", me.linkedin]].filter(([, url]) => url);

// drops group headings, if skills are grouped
const names = skills.flatMap((g) => (Array.isArray(g) ? g.flat(Infinity).slice(1) : [g]));

export default function App() {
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
      <nav>
        {["home", "about", "work", "contact"].map((id) => <a key={id} href={`#${id}`}>{id}</a>)}
      </nav>

      <header id="home">
        <div>
          <h1>Hi, I’m {me.name}</h1>
          <h2 className="grad">Full-Stack Developer.</h2>
          <p>{intro}</p>
          <a className="btn" href="#contact">Contact</a>
        </div>
        <div className="portrait">
          {me.photo ? <img src={me.photo} alt={me.name} /> : <span>{me.name[0]}</span>}
        </div>
      </header>

      <main>
        <section id="about" className="fade">
          <div className="about-text">
            <h2 className="title grad">About</h2>
            <p>I learn by building. My projects cover civic reporting, lost and found, and AI companionship. I care about clean code and screens that feel easy to use.</p>
          </div>
          <div className="orb"><i /><i /><i /><b>{["build", "design", "learn"].map((w) => <em key={w}>{w}</em>)}</b></div>
          <div className="strip">
            <div>
              {[...names, ...names, ...names, ...names].map((x, i) => <span key={i} aria-hidden={i >= names.length}>{x}</span>)}
            </div>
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
              {p.images ? (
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
        <span>{new Date().getFullYear()} · {me.name}</span>
        <div>{socials.map(([l, u]) => <a key={l} href={u}>{l}</a>)}</div>
      </footer>
    </>
  );
}