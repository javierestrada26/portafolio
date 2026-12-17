import { ArrowUpRight, Github, Star } from "lucide-react";
import type { GitHubRepo } from "@/lib/github";

export function ProjectGrid({ repos, locale }: { repos: GitHubRepo[]; locale: string }) {
  const es = locale === "es";

  if (!repos.length) {
    return (
      <div className="empty-projects">
        <div className="empty-icon"><Github size={22} /></div>
        <h3>{es ? "Tus repositorios aparecerán aquí" : "Your repositories will appear here"}</h3>
        <p>{es ? "No fue posible cargar los repositorios ahora. También puedes visitar mi perfil de GitHub." : "Repositories could not be loaded right now. You can also visit my GitHub profile."}</p>
        <a className="text-link" href="https://github.com/javierestrada26" target="_blank" rel="noreferrer">
          {es ? "Ver GitHub" : "Visit GitHub"} <ArrowUpRight size={15} />
        </a>
      </div>
    );
  }

  return (
    <div className="project-grid">
      {repos.map((repo) => (
        <article className="project-card" key={repo.id}>
          <div className="project-card-top">
            <span className="project-type">REPOSITORY</span>
            <a href={repo.html_url} target="_blank" rel="noreferrer" aria-label={`Open ${repo.name} on GitHub`}>
              <ArrowUpRight size={18} />
            </a>
          </div>
          <h3>{repo.name.replaceAll("-", " ")}</h3>
          <p>{repo.description || (es ? "Repositorio de código en GitHub." : "Code repository on GitHub.")}</p>
          <div className="project-meta">
            {repo.language ? <span><i className="language-dot" />{repo.language}</span> : null}
            <span><Star size={13} /> {repo.stargazers_count}</span>
            {repo.homepage ? <a href={repo.homepage} target="_blank" rel="noreferrer">{es ? "Demo" : "Live demo"} <ArrowUpRight size={12} /></a> : null}
          </div>
          {repo.topics?.length ? <div className="tag-list">{repo.topics.slice(0, 4).map((topic) => <span className="tag" key={topic}>{topic}</span>)}</div> : null}
        </article>
      ))}
    </div>
  );
}
