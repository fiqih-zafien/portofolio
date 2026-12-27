import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  certCategories, certs, competencies, education, experience, languages, learning,
  profile, projects, skills, ui, type Cert,
} from "./data/content";
import { LangContext, initialLang, initialTheme, useReveal, useT, useTyped, type Lang } from "./hooks";
import { Arrow, Badge, Close, Download, External, Github, Linkedin, Mail, Menu, Moon, Pin, Shield, Sun } from "./components/Icons";

/* ---------- util kecil ---------- */
function Section({ id, index, title, children }: { id: string; index: string; title: string; children: ReactNode }) {
  const ref = useReveal<HTMLElement>();
  return (
    <section id={id} ref={ref} className="section reveal">
      <h2 className="section-title">
        <span className="mono idx">{index}</span> {title}
      </h2>
      {children}
    </section>
  );
}

/* ---------- Navbar ---------- */
function Nav({ lang, setLang, theme, setTheme }: {
  lang: Lang; setLang: (l: Lang) => void; theme: "dark" | "light"; setTheme: (t: "dark" | "light") => void;
}) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const items: [string, string][] = [
    ["about", t(ui.nav.about)], ["skills", t(ui.nav.skills)], ["projects", t(ui.nav.projects)],
    ["certs", t(ui.nav.certs)], ["experience", t(ui.nav.experience)], ["contact", t(ui.nav.contact)],
  ];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    const onDown = (e: PointerEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    const onResize = () => { if (window.innerWidth > 860) setOpen(false); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header className="nav" ref={ref}>
      <div className="wrap nav-in">
        <a href="#top" className="brand mono" aria-label="Home">
          <Shield /> <span>{profile.handle}<b>@</b>portfolio</span>
        </a>
        <nav className="links" aria-label="Main">
          {items.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <div className="tools">
          <button className="chip-btn mono" onClick={() => setLang(lang === "en" ? "id" : "en")} aria-label="Switch language">
            <span className={lang === "id" ? "on" : ""}>ID</span>/<span className={lang === "en" ? "on" : ""}>EN</span>
          </button>
          <button className="icon-btn" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label="Toggle theme">
            {theme === "dark" ? <Sun /> : <Moon />}
          </button>
          <button
            className="icon-btn menu-btn"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? t(ui.misc.close) : t(ui.misc.menu)}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="mnav" id="mobile-nav" aria-label="Main">
          <div className="wrap">
            {items.map(([id, label]) => (
              <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
                {label} <Arrow />
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  const t = useT();
  const typed = useTyped(profile.roles.map(t));
  const certCount = certs.length;
  return (
    <section id="top" className="hero wrap">
      <div className="hero-text">
        <p className="status mono"><span className="dot" /> {t(profile.status)}</p>
        <h1>
          {profile.name.split(" ").slice(0, 2).join(" ")}<br />
          <span className="accent">{profile.name.split(" ").slice(2).join(" ")}</span>
        </h1>
        <p className="role mono">&gt; {typed}<span className="caret" /></p>
        <p className="lead">{t(profile.tagline)}</p>
        <div className="cta">
          <a className="btn primary" href="#projects">{t(ui.hero.cta1)} <Arrow /></a>
          <a className="btn" href={profile.cv} target="_blank" rel="noreferrer">{t(ui.hero.cta2)} <Download /></a>
        </div>
        <div className="social">
          <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
          <a href={profile.links.credly} target="_blank" rel="noreferrer" aria-label="Credly"><Badge /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email"><Mail /></a>
        </div>
      </div>

      <div className="hero-side">
        <div className="term" role="img" aria-label="Terminal summary of profile">
          <div className="term-bar"><i /><i /><i /><span className="mono">~/fiqih</span></div>
          <div className="term-body mono">
            <p><b>$</b> whoami</p>
            <p className="out">{profile.name}</p>
            <p><b>$</b> cat focus.txt</p>
            <p className="out">SOC · Network Sec · Cloud Sec · DevOps</p>
            <p><b>$</b> stack --list</p>
            <p className="out">Python · PHP/Laravel · JS/TS · Spark</p>
            <p><b>$</b> status</p>
            <p className="out ok">✓ {t(profile.status)}</p>
            <p><b>$</b> <span className="caret" /></p>
          </div>
        </div>
        <img className="avatar" src={profile.avatar} alt="Muhammad Fiqih Mu'azaidin" width={96} height={96} />
      </div>

      <ul className="stats">
        {profile.stats.map((s) => (
          <li key={s.label.en}>
            <strong>{s.value === "#certs" ? `${certCount}` : s.value}</strong>
            <span>{t(s.label)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- About ---------- */
function About() {
  const t = useT();
  const edu = education;
  return (
    <Section id="about" index="01" title={t(ui.sections.about)}>
      <div className="two">
        <div className="prose">
          {profile.about.map((p, i) => <p key={i}>{t(p)}</p>)}
          <p className="loc"><Pin /> {t(profile.location)}</p>
        </div>
        <div className="card">
          <h3 className="mono small">{t(ui.sections.education)}</h3>
          {edu.map((e) => (
            <div className="edu" key={e.school}>
              <div className="row">
                <strong>{e.school}</strong>
                <span className="muted mono small">{t(e.period)}</span>
              </div>
              <div className="muted">{t(e.program)}{t(e.note) && <> · <span className="accent">{t(e.note)}</span></>}</div>
              {t(e.courses) && (
                <p className="small muted"><b>{t(ui.misc.coursework)}:</b> {t(e.courses)}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ---------- Skills ---------- */
function Skills() {
  const t = useT();
  return (
    <Section id="skills" index="02" title={t(ui.sections.skills)}>
      <div className="grid skills">
        {skills.map((g) => (
          <div className="card" key={g.title.en}>
            <h3 className="mono small">{t(g.title)}</h3>
            <div className="tags">{g.items.map((i) => <span className="tag" key={i}>{i}</span>)}</div>
          </div>
        ))}
      </div>
      <div className="two mt">
        <div className="card">
          <h3 className="mono small">{t(ui.misc.competencies)}</h3>
          <div className="tags">{competencies.map((c) => <span className="tag soft" key={c.en}>{t(c)}</span>)}</div>
        </div>
        <div className="card">
          <h3 className="mono small">{t(ui.misc.languages)}</h3>
          <ul className="langs">
            {languages.map((l) => <li key={l.name.en}><span>{t(l.name)}</span><span className="muted mono small">{t(l.level)}</span></li>)}
          </ul>
        </div>
      </div>
    </Section>
  );
}

/* ---------- Projects ---------- */
function Projects() {
  const t = useT();
  return (
    <Section id="projects" index="03" title={t(ui.sections.projects)}>
      <div className="grid projects">
        {projects.map((p) => (
          <article className={`card project${p.featured ? " featured" : ""}`} key={p.title.en}>
            <div className="row top">
              <span className="muted mono small">{t(p.kind)}</span>
              <span className="mono small year">{p.year}</span>
            </div>
            <h3>{t(p.title)} {p.featured && <em className="badge-f mono">{t(ui.misc.featured)}</em>}</h3>
            <ul>{p.points.map((pt, i) => <li key={i}>{t(pt)}</li>)}</ul>
            <div className="tags">{p.tags.map((x) => <span className="tag" key={x}>{x}</span>)}</div>
            {(p.repo || p.demo) && (
              <div className="plinks">
                {p.repo && <a href={p.repo} target="_blank" rel="noreferrer"><Github /> {t(ui.misc.repo)}</a>}
                {p.demo && <a href={p.demo} target="_blank" rel="noreferrer"><External /> {t(ui.misc.demo)}</a>}
              </div>
            )}
          </article>
        ))}
      </div>
      <p className="more">
        <a href={profile.links.github} target="_blank" rel="noreferrer"><Github /> github.com/fiqih-zafien <External /></a>
      </p>
    </Section>
  );
}

/* ---------- Certificates ---------- */
const certImg = (c: Cert) => `./certificates/${c.file}.${c.ext ?? "jpg"}`;

function Certs() {
  const t = useT();
  const [cat, setCat] = useState<(typeof certCategories)[number]["key"]>("all");
  const [open, setOpen] = useState<Cert | null>(null);
  const list = useMemo(() => certs.filter((c) => cat === "all" || c.cat === cat), [cat]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  return (
    <Section id="certs" index="04" title={t(ui.sections.certs)}>
      <div className="filters" role="tablist">
        {certCategories.map((c) => (
          <button key={c.key} role="tab" aria-selected={cat === c.key} className={`filter mono${cat === c.key ? " active" : ""}`} onClick={() => setCat(c.key)}>
            {t(c.label)}
          </button>
        ))}
      </div>
      <div className="grid certs">
        {list.map((c) => {
          const inner = (
            <>
              <div className={`thumb${c.file ? "" : " ph"}${c.ext === "png" ? " fit" : ""}`}>
                {c.file ? <img src={certImg(c)} alt="" loading="lazy" /> : <Badge width={34} height={34} />}
                {c.highlight && <em className="badge-f mono">★</em>}
              </div>
              <div className="cbody">
                <h3>{t(c.title)}</h3>
                <p className="muted small">{c.issuer}</p>
                <p className="mono small date">{t(c.date)}</p>
              </div>
            </>
          );
          return c.file ? (
            <button className="card cert" key={c.id} onClick={() => setOpen(c)} aria-label={t(c.title)}>{inner}</button>
          ) : (
            <a className="card cert" key={c.id} href={profile.links.credly} target="_blank" rel="noreferrer" title={t(ui.misc.noFile)}>{inner}</a>
          );
        })}
      </div>

      <div className="card learn mt">
        <h3 className="mono small">{t(ui.misc.learning)}</h3>
        <ul>{learning.map((x) => <li key={x.en}>{t(x)}</li>)}</ul>
      </div>
      <p className="more">
        <a href={profile.links.credly} target="_blank" rel="noreferrer"><Badge /> {t(ui.misc.viewOnCredly)} <External /></a>
      </p>

      {open && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={t(open.title)} onClick={() => setOpen(null)}>
          <div className="lb-in" onClick={(e) => e.stopPropagation()}>
            <img src={certImg(open)} alt={t(open.title)} />
            <div className="lb-bar">
              <div><strong>{t(open.title)}</strong><div className="muted small">{open.issuer} · {t(open.date)}</div></div>
              <div className="lb-act">
                <a className="btn" href={`./certificates/${open.file}.pdf`} target="_blank" rel="noreferrer">{t(ui.misc.openPdf)} <External /></a>
                <button className="btn" onClick={() => setOpen(null)} autoFocus>{t(ui.misc.close)}</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </Section>
  );
}

/* ---------- Experience ---------- */
function Experience() {
  const t = useT();
  return (
    <Section id="experience" index="05" title={t(ui.sections.experience)}>
      <ol className="timeline">
        {experience.map((e) => (
          <li key={e.org + e.role.en}>
            <div className="row">
              <h3>{t(e.role)} <span className="muted">· {e.org}</span></h3>
              <span className="mono small muted">{t(e.period)}</span>
            </div>
            <ul>{e.points.map((p, i) => <li key={i}>{t(p)}</li>)}</ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* ---------- Contact ---------- */
function Contact() {
  const t = useT();
  return (
    <Section id="contact" index="06" title={t(ui.sections.contact)}>
      <div className="card contact">
        <p>{t(ui.misc.contactText)}</p>
        <div className="cta">
          <a className="btn primary" href={`mailto:${profile.email}`}><Mail /> {t(ui.misc.sendEmail)}</a>
          <a className="btn" href={profile.links.linkedin} target="_blank" rel="noreferrer"><Linkedin /> LinkedIn</a>
          <a className="btn" href={profile.links.github} target="_blank" rel="noreferrer"><Github /> GitHub</a>
        </div>
        <p className="mono small muted">{profile.email}</p>
      </div>
    </Section>
  );
}

/* ---------- Root ---------- */
export default function App() {
  const [lang, setLang] = useState<Lang>(initialLang);
  const [theme, setTheme] = useState<"dark" | "light">(initialTheme);

  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem("lang", lang); } catch { /* abaikan */ }
  }, [lang]);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch { /* abaikan */ }
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#0b0f14" : "#f6f8fa");
  }, [theme]);

  return (
    <LangContext.Provider value={lang}>
      <Nav lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} />
      <main>
        <Hero />
        <div className="wrap">
          <About />
          <Skills />
          <Projects />
          <Certs />
          <Experience />
          <Contact />
        </div>
      </main>
      <Footer />
    </LangContext.Provider>
  );
}

function Footer() {
  const t = useT();
  return (
    <footer className="footer">
      <div className="wrap row">
        <span className="muted small">© {new Date().getFullYear()} {profile.name} · {t(ui.misc.built)}</span>
        <a className="small" href="#top">{t(ui.misc.toTop)} ↑</a>
      </div>
    </footer>
  );
}
