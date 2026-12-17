import Link from "next/link";
import { ArrowDown, ArrowUpRight, Braces, Cloud, Code2, Github, Linkedin, Mail, ShieldCheck, Terminal } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectGrid } from "@/components/ProjectGrid";
import { profile } from "@/data/profile";
import { stack } from "@/data/stack";
import { experience } from "@/data/experience";
import { certifications, additionalLearning } from "@/data/certifications";
import { getGitHubRepos } from "@/lib/github";

const copy = {
  es: {
    availability: "Abierto a oportunidades",
    heroTitle: <>Construyendo sistemas<br /><span>confiables y seguros.</span></>,
    heroText: "Backend engineering, automatización de infraestructura y seguridad aplicada al desarrollo de software.",
    projects: "Explorar proyectos",
    contact: "Hablemos",
    aboutEyebrow: "01 / PERFIL",
    aboutTitle: "Ingeniería con mentalidad de sistemas.",
    aboutDescription: "Desarrollo backend, seguridad de la información y prácticas DevOps en un mismo enfoque.",
    stackEyebrow: "02 / TECNOLOGÍAS",
    stackTitle: "Mi stack técnico.",
    stackDescription: "Herramientas y conceptos con los que he trabajado en desarrollo, infraestructura y seguridad.",
    experienceEyebrow: "03 / TRAYECTORIA",
    experienceTitle: "Experiencia profesional.",
    experienceDescription: "Roles, responsabilidades y resultados de mi recorrido profesional.",
    projectsEyebrow: "04 / TRABAJO",
    projectsTitle: "Proyectos en GitHub.",
    projectsDescription: "Repositorios públicos cargados desde GitHub. Los proyectos destacados se pueden ampliar manualmente.",
    certificationsEyebrow: "05 / FORMACIÓN",
    certificationsTitle: "Educación y aprendizaje continuo.",
    education: "Formación académica",
    certificates: "Certificaciones",
    additional: "Formación complementaria",
    blogEyebrow: "06 / NOTAS",
    blogTitle: "Ideas, aprendizajes y notas técnicas.",
    blogText: "Un espacio para compartir soluciones, experimentos, documentación y novedades sobre tecnología.",
    blogButton: "Visitar el blog",
    contactEyebrow: "07 / CONTACTO",
    contactTitle: "¿Construimos algo confiable?",
    contactText: "Si tienes una oportunidad, una idea o quieres conversar sobre tecnología, puedes escribirme.",
    email: "Enviar un correo",
    footer: "Diseñado y construido con Next.js. Desplegado para la web.",
    terminal: "sistema",
    terminalStatus: "operativo",
  },
  en: {
    availability: "Open to opportunities",
    heroTitle: <>Building systems<br /><span>that are reliable and secure.</span></>,
    heroText: "Backend engineering, infrastructure automation, and security applied to software development.",
    projects: "Explore projects",
    contact: "Let's talk",
    aboutEyebrow: "01 / PROFILE",
    aboutTitle: "Engineering with a systems mindset.",
    aboutDescription: "Backend development, information security, and DevOps practices in one approach.",
    stackEyebrow: "02 / TECHNOLOGIES",
    stackTitle: "My technical stack.",
    stackDescription: "Tools and concepts I have worked with across software, infrastructure, and security.",
    experienceEyebrow: "03 / CAREER",
    experienceTitle: "Professional experience.",
    experienceDescription: "Roles, responsibilities, and outcomes from my professional journey.",
    projectsEyebrow: "04 / WORK",
    projectsTitle: "GitHub projects.",
    projectsDescription: "Public repositories loaded from GitHub. Featured case studies can be curated separately.",
    certificationsEyebrow: "05 / LEARNING",
    certificationsTitle: "Education and continuous learning.",
    education: "Education",
    certificates: "Certifications",
    additional: "Additional learning",
    blogEyebrow: "06 / NOTES",
    blogTitle: "Ideas, learnings, and technical notes.",
    blogText: "A space to share solutions, experiments, documentation, and technology updates.",
    blogButton: "Visit the blog",
    contactEyebrow: "07 / CONTACT",
    contactTitle: "Shall we build something reliable?",
    contactText: "Have an opportunity, an idea, or want to talk technology? Feel free to reach out.",
    email: "Send an email",
    footer: "Designed and built with Next.js. Deployed for the web.",
    terminal: "system",
    terminalStatus: "operational",
  },
};

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang = locale === "en" ? "en" : "es";
  const t = copy[lang];
  const repos = await getGitHubRepos();

  return (
    <>
      <Navigation locale={lang} />
      <main>
        <section className="hero shell">
          <div className="hero-copy">
            <div className="availability"><span className="pulse" />{t.availability}</div>
            <p className="eyebrow">BACKEND ENGINEERING / DEVOPS / SECURITY</p>
            <h1>{t.heroTitle}</h1>
            <p className="hero-description">{t.heroText}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">{t.projects} <ArrowUpRight size={16} /></a>
              <a className="button button-secondary" href="#contact">{t.contact} <ArrowUpRight size={16} /></a>
            </div>
            <div className="social-links">
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a>
              <a href={`mailto:${profile.email}`}><Mail size={16} /> Email</a>
            </div>
          </div>
          <div className="terminal-window">
            <div className="terminal-bar">
              <div className="window-dots"><i /><i /><i /></div>
              <span>{t.terminal} — profile.ts</span>
              <span className="terminal-live"><i /> {t.terminalStatus}</span>
            </div>
            <div className="terminal-body">
              <p><span className="syntax-muted">const</span> engineer = {"{"}</p>
              <p className="indent"><span className="syntax-key">focus</span>: <span className="syntax-string">{'"Backend & DevOps"'}</span>,</p>
              <p className="indent"><span className="syntax-key">security</span>: <span className="syntax-string">{'"by design"'}</span>,</p>
              <p className="indent"><span className="syntax-key">automation</span>: <span className="syntax-string">{'"CI/CD"'}</span>,</p>
              <p className="indent"><span className="syntax-key">cloud</span>: [<span className="syntax-string">{'"GCP"'}</span>, <span className="syntax-string">{'"Railway"'}</span>],</p>
              <p className="indent"><span className="syntax-key">mindset</span>: <span className="syntax-string">{'"keep learning"'}</span></p>
              <p>{"};"}</p>
              <div className="terminal-divider" />
              <p><span className="syntax-muted">$</span> whoami</p>
              <p className="terminal-output">Rodrigo Estrada<span className="cursor">_</span></p>
            </div>
            <div className="terminal-footer"><span><i /> TypeScript</span><span>UTF-8</span><span>LF</span></div>
          </div>
          <a className="scroll-cue" href="#about"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
        </section>

        <section className="section shell" id="about">
          <SectionHeading eyebrow={t.aboutEyebrow} title={t.aboutTitle} description={t.aboutDescription} />
          <div className="about-grid">
            <div className="about-copy">
              <p>{profile.summary[lang]}</p>
              <p>{profile.about[lang]}</p>
              <div className="location-line"><span className="status-dot" /> {profile.location}</div>
            </div>
            <div className="principles-grid">
              <div className="principle-card"><Code2 /><h3>Backend first</h3><p>APIs, services, architecture and maintainability.</p></div>
              <div className="principle-card"><Cloud /><h3>Automation</h3><p>Containers, deployment workflows and cloud.</p></div>
              <div className="principle-card"><ShieldCheck /><h3>Security mindset</h3><p>Access control, least privilege and traceability.</p></div>
              <div className="principle-card"><Braces /><h3>Continuous learning</h3><p>Specifications, validation and AI-assisted workflows.</p></div>
            </div>
          </div>
        </section>

        <section className="section section-alt" id="stack">
          <div className="shell">
            <SectionHeading eyebrow={t.stackEyebrow} title={t.stackTitle} description={t.stackDescription} />
            <div className="stack-grid">
              {stack.map((group, index) => (
                <article className="stack-card" key={group.title}>
                  <div className="stack-card-head"><span>0{index + 1}</span><Terminal size={17} /></div>
                  <h3>{group.title}</h3>
                  <p>{group.description[lang]}</p>
                  <div className="tag-list">{group.technologies.map((tech) => <span className="tag" key={tech}>{tech}</span>)}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section shell" id="experience">
          <SectionHeading eyebrow={t.experienceEyebrow} title={t.experienceTitle} description={t.experienceDescription} />
          <div className="timeline">
            {experience.map((item, index) => (
              <article className="timeline-item" key={`${item.company}-${item.period.es}`}>
                <div className="timeline-marker"><span>{String(index + 1).padStart(2, "0")}</span></div>
                <div className="timeline-content">
                  <div className="experience-top"><div><h3>{item.role[lang]}</h3><p className="company">{item.company}{item.type ? ` · ${item.type[lang]}` : ""}</p></div><span className="period">{item.period[lang]}</span></div>
                  <p className="experience-location">{item.location}</p>
                  <ul>{item.achievements[lang].map((achievement) => <li key={achievement}>{achievement}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-alt" id="projects">
          <div className="shell">
            <SectionHeading eyebrow={t.projectsEyebrow} title={t.projectsTitle} description={t.projectsDescription} />
            <ProjectGrid repos={repos} locale={lang} />
            <div className="section-bottom-link"><a className="text-link" href={profile.github} target="_blank" rel="noreferrer">GitHub profile <ArrowUpRight size={15} /></a></div>
          </div>
        </section>

        <section className="section shell" id="learning">
          <SectionHeading eyebrow={t.certificationsEyebrow} title={t.certificationsTitle} />
          <div className="learning-grid">
            <div className="learning-panel">
              <p className="eyebrow">{t.education}</p>
              <h3>{profile.education.degree[lang]}</h3>
              <p>{profile.education.institution}</p>
              <span>{profile.education.location} · {profile.education.date[lang]}</span>
            </div>
            <div className="learning-panel">
              <p className="eyebrow">{t.certificates}</p>
              <ul className="cert-list">{certifications[lang].map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          </div>
          <div className="additional-learning"><p className="eyebrow">{t.additional}</p><div className="tag-list">{additionalLearning[lang].map((item) => <span className="tag" key={item}>{item}</span>)}</div></div>
        </section>

        <section className="section blog-band" id="blog">
          <div className="shell blog-band-inner">
            <div><p className="eyebrow">{t.blogEyebrow}</p><h2>{t.blogTitle}</h2><p>{t.blogText}</p></div>
            <Link className="button button-secondary" href={`/${lang}/blog`}>{t.blogButton} <ArrowUpRight size={16} /></Link>
          </div>
        </section>

        <section className="section shell contact-section" id="contact">
          <SectionHeading eyebrow={t.contactEyebrow} title={t.contactTitle} description={t.contactText} />
          <div className="contact-card">
            <div><p className="eyebrow">{"LET'S CONNECT"}</p><a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a></div>
            <div className="contact-actions">
              <a className="button button-primary" href={`mailto:${profile.email}`}>{t.email} <ArrowUpRight size={16} /></a>
              <a className="icon-button" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
              <a className="icon-button" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer shell"><span>© {new Date().getFullYear()} Rodrigo Estrada</span><span>{t.footer}</span><a href="#top">Back to top ↑</a></footer>
    </>
  );
}
