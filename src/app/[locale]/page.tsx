import Link from "next/link";
import { Navigation } from "@/components/Navigation";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectGrid } from "@/components/ProjectGrid";
import { HomeHero } from "@/components/HomeHero";
import { AdditionalLearning } from "@/components/AdditionalLearning";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { profile } from "@/data/profile";
import { stack } from "@/data/stack";
import { stackTechnologyIcons } from "@/data/stackIcons";
import { experience } from "@/data/experience";
import { certifications } from "@/data/certifications";

const copy = {
  es: {
    availability: "Abierto a oportunidades",
    heroTitle: "Construyendo sistemas confiables y seguros.",
    heroText: "Desarrollo APIs y microservicios con Node.js, NestJS y TypeScript, los empaqueto con Docker y automatizo su entrega con CI/CD.",
    projects: "Explorar proyectos",
    contact: "Hablemos",
    cv: "Descargar CV",
    aboutEyebrow: "Perfil",
    aboutTitle: "Ingeniería con mentalidad de sistemas.",
    stackEyebrow: "Tecnologías",
    stackTitle: "Stack técnico.",
    stackDescription: "Herramientas y principios aplicados en desarrollo backend, infraestructura y seguridad.",
    experienceEyebrow: "Trayectoria",
    experienceTitle: "Experiencia profesional.",
    projectsEyebrow: "Trabajo seleccionado",
    projectsTitle: "Proyectos destacados.",
    projectsAll: "Ver todos en GitHub",
    certificationsEyebrow: "Formación",
    certificationsTitle: "Educación y certificaciones.",
    education: "Formación académica",
    certificates: "Certificaciones clave",
    blogEyebrow: "Blog",
    blogTitle: "Ideas, aprendizajes y notas técnicas.",
    blogText: "Un espacio para compartir soluciones, experimentos, documentación y novedades sobre tecnología.",
    blogButton: "Visitar el blog",
    contactEyebrow: "Contacto",
    contactTitle: "¿Construimos algo confiable?",
    contactText: "Si tienes una oportunidad en backend, DevOps o seguridad de la información, podemos conversar directamente.",
    directEmail: "Correo directo",
    email: "Enviar correo",
  },
  en: {
    availability: "Open to opportunities",
    heroTitle: "Building reliable and secure systems.",
    heroText: "Backend engineering, infrastructure automation, and security applied to software development.",
    projects: "Explore projects",
    contact: "Let’s talk",
    cv: "Download CV",
    aboutEyebrow: "Profile",
    aboutTitle: "Systems-minded engineering.",
    stackEyebrow: "Technologies",
    stackTitle: "Technical stack.",
    stackDescription: "Tools and principles applied across backend development, infrastructure, and security.",
    experienceEyebrow: "Background",
    experienceTitle: "Professional experience.",
    projectsEyebrow: "Selected work",
    projectsTitle: "Featured projects.",
    projectsAll: "View all on GitHub",
    certificationsEyebrow: "Education",
    certificationsTitle: "Education & certifications.",
    education: "Education",
    certificates: "Key certifications",
    blogEyebrow: "Blog",
    blogTitle: "Ideas, learnings, and technical notes.",
    blogText: "A space to share solutions, experiments, documentation, and technology updates.",
    blogButton: "Visit the blog",
    contactEyebrow: "Contact",
    contactTitle: "Shall we build something reliable?",
    contactText: "If you have an opportunity in backend, DevOps, or information security, we can talk directly.",
    directEmail: "Direct email",
    email: "Send email",
  },
};

// Iconos Material Symbols según la referencia (principios y grupos de stack).
const principleIcons = ["code", "cloud_sync", "verified_user", "terminal"] as const;
const stackIcons = ["dns", "deployed_code", "shield", "database", "web", "auto_awesome"] as const;

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang = locale === "en" ? "en" : "es";
  const t = copy[lang];

  // URL pública del CV según el idioma activo (SPEC 04).
  // Ausente o vacía => el CTA de ese idioma se omite; nunca cae al otro idioma.
  const rawCvUrl = lang === "en" ? process.env.NEXT_PUBLIC_CV_EN_URL : process.env.NEXT_PUBLIC_CV_ES_URL;
  const cvUrl = rawCvUrl?.trim() ? rawCvUrl : undefined;

  return (
    <>
      <Navigation key={lang} locale={lang} animateOnMount />
      <main>
        <HomeHero
          key={lang}
          locale={lang}
          availability={t.availability}
          heroTitle={t.heroTitle}
          heroText={t.heroText}
          projectsLabel={t.projects}
          contactLabel={t.contact}
          cvLabel={t.cv}
          cvUrl={cvUrl}
        />

        <div className="max-w-5xl mx-auto px-page-margin md:px-gutter-xl">
          <hr className="border-light-outline-variant/20 dark:border-dark-outline-variant/20" />
        </div>

        <section id="perfil" className="max-w-5xl mx-auto px-page-margin md:px-gutter-xl py-20 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              <span className="font-mono text-label-sm text-light-primary dark:text-dark-primary uppercase tracking-wider">
                {t.aboutEyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                {t.aboutTitle}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                {profile.summary[lang]}
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                {profile.about[lang]}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md items-stretch">
              {profile.principles.map((principle, index) => (
                <article
                  key={principle.title}
                  className="h-full p-gutter-lg rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant/40 dark:border-dark-outline-variant/40 flex flex-col gap-gutter-sm transition-colors duration-card-hover hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
                >
                  <header className="flex items-center justify-between gap-gutter-sm">
                    <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                      {principle.title}
                    </h3>
                    <span className="material-symbols-outlined text-[20px] text-light-primary dark:text-dark-primary" aria-hidden="true">
                      {principleIcons[index]}
                    </span>
                  </header>
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {principle.description[lang]}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <div className="max-w-5xl mx-auto px-page-margin md:px-gutter-xl">
          <hr className="border-light-outline-variant/20 dark:border-dark-outline-variant/20" />
        </div>

        <section id="stack" className="max-w-5xl mx-auto px-page-margin md:px-gutter-xl py-20 md:py-24">
          <SectionHeading variant="split" eyebrow={t.stackEyebrow} title={t.stackTitle} description={t.stackDescription} />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md items-stretch">
            {stack.map((group, index) => (
              <article
                key={group.title}
                className="h-full p-gutter-lg rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant/40 dark:border-dark-outline-variant/40 flex flex-col gap-gutter-md"
              >
                <header className="flex items-center justify-between md:h-6">
                  <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                    {group.title}
                  </h3>
                  <span className="material-symbols-outlined text-[18px] text-light-primary dark:text-dark-primary" aria-hidden="true">
                    {stackIcons[index]}
                  </span>
                </header>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant md:h-10">
                  {group.description[lang]}
                </p>
                <div className="flex flex-wrap gap-gutter-xs pt-gutter-xs">
                  {group.technologies.map((tech) => {
                    const Icon = stackTechnologyIcons[tech];
                    return (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-gutter-xs px-2 py-1 rounded-sm bg-light-surface-container dark:bg-dark-surface-container font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
                      >
                        <Icon size={14} className="shrink-0" aria-hidden="true" />
                        {tech}
                      </span>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="max-w-5xl mx-auto px-page-margin md:px-gutter-xl">
          <hr className="border-light-outline-variant/20 dark:border-dark-outline-variant/20" />
        </div>

        <section id="experiencia" className="max-w-5xl mx-auto px-page-margin md:px-gutter-xl py-20 md:py-24">
          <SectionHeading eyebrow={t.experienceEyebrow} title={t.experienceTitle} />
          <div className="flex flex-col divide-y divide-light-outline-variant/25 dark:divide-dark-outline-variant/25">
            {experience.map((item) => (
              <article
                key={`${item.company}-${item.period.es}`}
                className="py-8 first:pt-0 last:pb-0 grid grid-cols-1 md:grid-cols-12 gap-gutter-md"
              >
                <div className="md:col-span-4 flex flex-col gap-1">
                  <time className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                    {item.period[lang]}
                  </time>
                  <span className="font-body text-body-sm text-light-primary dark:text-dark-primary">
                    {item.company}
                    {item.type ? ` · ${item.type[lang]}` : ""}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {item.location}
                  </span>
                </div>
                <div className="md:col-span-8 flex flex-col gap-gutter-sm">
                  <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                    {item.role[lang]}
                  </h3>
                  <ul className="space-y-2 font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant list-disc pl-5">
                    {item.achievements[lang].map((achievement) => (
                      <li key={achievement}>{achievement}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="max-w-5xl mx-auto px-page-margin md:px-gutter-xl">
          <hr className="border-light-outline-variant/20 dark:border-dark-outline-variant/20" />
        </div>

        <section id="proyectos" className="max-w-5xl mx-auto px-page-margin md:px-gutter-xl py-20 md:py-24">
          <SectionHeading
            variant="split"
            eyebrow={t.projectsEyebrow}
            title={t.projectsTitle}
            action={
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline"
              >
                <span>{t.projectsAll}</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_outward</span>
              </a>
            }
          />
          <ProjectGrid locale={lang} />
        </section>

        <div className="max-w-5xl mx-auto px-page-margin md:px-gutter-xl">
          <hr className="border-light-outline-variant/20 dark:border-dark-outline-variant/20" />
        </div>

        <section id="formacion" className="max-w-5xl mx-auto px-page-margin md:px-gutter-xl py-20 md:py-24">
          <SectionHeading eyebrow={t.certificationsEyebrow} title={t.certificationsTitle} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch mb-gutter-lg">
            <article className="h-full p-gutter-lg rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant/40 dark:border-dark-outline-variant/40 flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-label-sm text-light-primary dark:text-dark-primary uppercase">{t.education}</span>
                <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                  {profile.education.degree[lang]}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {profile.education.institution}
                </p>
              </div>
              <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {profile.education.location} · {profile.education.date[lang]}
              </span>
            </article>

            <article className="h-full p-gutter-lg rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant/40 dark:border-dark-outline-variant/40 flex flex-col gap-gutter-sm">
              <span className="font-mono text-label-sm text-light-primary dark:text-dark-primary uppercase">{t.certificates}</span>
              <ul className="space-y-2.5 font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {certifications[lang].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-[18px] text-light-primary dark:text-dark-primary mt-0.5" aria-hidden="true">check_circle</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
          <AdditionalLearning locale={lang} />
        </section>

        <div className="max-w-5xl mx-auto px-page-margin md:px-gutter-xl">
          <hr className="border-light-outline-variant/20 dark:border-dark-outline-variant/20" />
        </div>

        <section id="blog" className="max-w-5xl mx-auto px-page-margin md:px-gutter-xl py-20 md:py-24">
          <SectionHeading eyebrow={t.blogEyebrow} title={t.blogTitle} />
          <div className="p-gutter-lg md:p-gutter-xl rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant/40 dark:border-dark-outline-variant/40 flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose">
              {t.blogText}
            </p>
            <Link
              href={`/${lang}/blog`}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high"
            >
              <span>{t.blogButton}</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_outward</span>
            </Link>
          </div>
        </section>

        <div className="max-w-5xl mx-auto px-page-margin md:px-gutter-xl">
          <hr className="border-light-outline-variant/20 dark:border-dark-outline-variant/20" />
        </div>

        <section id="contacto" className="max-w-5xl mx-auto px-page-margin md:px-gutter-xl py-20 md:py-24">
          <SectionHeading eyebrow={t.contactEyebrow} title={t.contactTitle} description={t.contactText} className="mb-8" />
          <div className="p-gutter-lg md:p-gutter-xl rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant/40 dark:border-dark-outline-variant/40 flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant uppercase">
                {t.directEmail}
              </span>
              <span className="font-headline text-headline-sm md:text-headline-lg-mobile text-light-on-surface dark:text-dark-on-surface">
                {profile.email}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-sm">
              <CopyEmailButton email={profile.email} locale={lang} />
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-lg transition-transform duration-state-change ease-state-change hover:-translate-y-0.5"
              >
                <span>{t.email}</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_outward</span>
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-light-outline-variant/20 dark:border-dark-outline-variant/20 py-8">
        <div className="max-w-5xl mx-auto px-page-margin md:px-gutter-xl flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
          <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            © {new Date().getFullYear()} Rodrigo Estrada · {profile.location}
          </span>
          <div className="flex items-center gap-gutter-lg">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change"
            >
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
