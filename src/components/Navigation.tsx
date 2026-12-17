import Link from "next/link";

export function Navigation({ locale }: { locale: string }) {
  const es = locale === "es";
  const items = es
    ? [["Sobre mí", "#about"], ["Stack", "#stack"], ["Experiencia", "#experience"], ["Proyectos", "#projects"], ["Blog", `/${locale}/blog`], ["Contacto", "#contact"]]
    : [["About", "#about"], ["Stack", "#stack"], ["Experience", "#experience"], ["Projects", "#projects"], ["Blog", `/${locale}/blog`], ["Contact", "#contact"]];

  return (
    <header className="site-header">
      <Link href={`/${locale}`} className="brand" aria-label="Home">
        <span className="brand-mark">RE</span>
        <span>RODRIGO<span className="brand-muted">.DEV</span></span>
      </Link>
      <nav className="nav-links" aria-label="Main navigation">
        {items.map(([label, href]) => (
          <Link key={label} href={href}>{label}</Link>
        ))}
      </nav>
      <div className="language-switch">
        <Link href="/es" className={es ? "active" : ""}>ES</Link>
        <span>/</span>
        <Link href="/en" className={!es ? "active" : ""}>EN</Link>
      </div>
    </header>
  );
}
