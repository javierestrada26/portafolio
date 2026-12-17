import Link from "next/link";
import { ArrowUpRight, Braces, Cloud, Code2, Github, Linkedin, ShieldCheck, Terminal } from "lucide-react";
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
    heroTitle: "Construyendo sistemas confiables y seguros.",
    heroText: "Backend engineering, automatización de infraestructura y seguridad aplicada al desarrollo de software.",
    projects: "Explorar proyectos",
    contact: "Hablemos",
    aboutEyebrow: "Perfil",
    aboutTitle: "Ingeniería con mentalidad de sistemas.",
    stackEyebrow: "Tecnologías",
    stackTitle: "Stack técnico.",
    stackDescription: "Herramientas y principios aplicados en desarrollo backend, infraestructura y seguridad.",
    experienceEyebrow: "Trayectoria",
    experienceTitle: "Experiencia profesional.",
    projectsEyebrow: "Trabajo seleccionado",
    projectsTitle: "Proyectos destacados.",
    projectsDescription: "Repositorios públicos cargados desde GitHub. Los proyectos destacados se pueden ampliar manualmente.",
    certificationsEyebrow: "Formación",
    certificationsTitle: "Educación y certificaciones.",
    education: "Formación académica",
    certificates: "Certificaciones",
    additional: "Formación complementaria",
    blogEyebrow: "06 / NOTAS",
    blogTitle: "Ideas, aprendizajes y notas técnicas.",
    blogText: "Un espacio para compartir soluciones, experimentos, documentación y novedades sobre tecnología.",
    blogButton: "Visitar el blog",
    contactEyebrow: "Contacto",
    contactTitle: "¿Construimos algo confiable?",
    contactText: "Si tienes una oportunidad en backend, DevOps o seguridad de la información, podemos conversar directamente.",
    email: "Enviar un correo",
    footer: "Diseñado y construido con Next.js. Desplegado para la web.",
    terminal: "sistema",
    terminalStatus: "operativo",
  },
  en: {
    availability: "Open to opportunities",
    heroTitle: "Building reliable and secure systems.",
    heroText: "Backend engineering, infrastructure automation, and security applied to software development.",
    projects: "Explore projects",
    contact: "Let’s talk",
    aboutEyebrow: "Profile",
    aboutTitle: "Systems-minded engineering.",
    stackEyebrow: "Technologies",
    stackTitle: "Technical stack.",
    stackDescription: "Tools and principles applied across backend development, infrastructure, and security.",
    experienceEyebrow: "Background",
    experienceTitle: "Professional experience.",
    projectsEyebrow: "Selected work",
    projectsTitle: "Featured projects.",
    projectsDescription: "Public repositories loaded from GitHub. Featured case studies can be curated separately.",
    certificationsEyebrow: "Education",
    certificationsTitle: "Education & certifications.",
    education: "Education",
    certificates: "Certifications",
    additional: "Additional learning",
    blogEyebrow: "06 / NOTES",
    blogTitle: "Ideas, learnings, and technical notes.",
    blogText: "A space to share solutions, experiments, documentation, and technology updates.",
    blogButton: "Visit the blog",
    contactEyebrow: "Contact",
    contactTitle: "Shall we build something reliable?",
    contactText: "If you have an opportunity in backend, DevOps, or information security, we can talk directly.",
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
        <section id="inicio" className="max-w-5xl mx-auto px-page-margin md:px-gutter-xl pt-16 pb-20 md:pt-24 md:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-7 flex flex-col items-start gap-gutter-lg animate-enter">
              {/* Chip de disponibilidad */}
              <span className="inline-flex items-center gap-gutter-sm px-3 py-1.5 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant/40 dark:border-dark-outline-variant/40 text-light-on-surface-variant dark:text-dark-on-surface-variant font-mono text-label-sm">
                <span className="w-2 h-2 rounded-full bg-status-online" aria-hidden="true" />
                <span>{t.availability} · {profile.location}</span>
              </span>

              <div className="flex flex-col gap-gutter-md">
                {/* Etiqueta técnica fija, igual que en la referencia */}
                <span className="font-mono text-label-sm text-light-primary dark:text-dark-primary uppercase tracking-wider">
                  BACKEND ENGINEERING · DEVOPS · SECURITY
                </span>
                <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                  {t.heroTitle}
                </h1>
                <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
                  {t.heroText}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <a
                  href={`/${lang}#proyectos`}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-lg transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
                >
                  <span>{t.projects}</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_outward</span>
                </a>
                <a
                  href={`/${lang}#contacto`}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-surface-container dark:hover:bg-dark-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
                >
                  <span>{t.contact}</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-lg pt-gutter-sm">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">code</span>
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">work</span>
                  <span>LinkedIn</span>
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-1.5 font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">mail</span>
                  <span>{profile.email}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 animate-enter-delay-2">
              {/* Terminal interactiva: se sustituye por TerminalCard en el paso 9 */}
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
            </div>
          </div>
        </section>

        <section className="section shell" id="perfil">
          <SectionHeading eyebrow={t.aboutEyebrow} title={t.aboutTitle} />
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
            <SectionHeading variant="split" eyebrow={t.stackEyebrow} title={t.stackTitle} description={t.stackDescription} />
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

        <section className="section shell" id="experiencia">
          <SectionHeading eyebrow={t.experienceEyebrow} title={t.experienceTitle} />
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

        <section className="section section-alt" id="proyectos">
          <div className="shell">
            <SectionHeading variant="split" eyebrow={t.projectsEyebrow} title={t.projectsTitle} description={t.projectsDescription} />
            <ProjectGrid repos={repos} locale={lang} />
            <div className="section-bottom-link"><a className="text-link" href={profile.github} target="_blank" rel="noreferrer">GitHub profile <ArrowUpRight size={15} /></a></div>
          </div>
        </section>

        <section className="section shell" id="formacion">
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

        <section className="section shell contact-section" id="contacto">
          <SectionHeading eyebrow={t.contactEyebrow} title={t.contactTitle} description={t.contactText} className="mb-8" />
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
