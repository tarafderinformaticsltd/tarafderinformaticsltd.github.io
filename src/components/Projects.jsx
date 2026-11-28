import { Icon, Reveal, SecHead } from "./ui";

export default function Projects({ data }) {
  return (
    <section className="section projects" id="projects">
      <div className="container">
        <SecHead eyebrow={data.eyebrow} heading={data.heading} text={data.text} />
        <div className="project-grid">
          {data.items.map((p, i) => (
            <Reveal
              as="a"
              delay={i % 2}
              className="project"
              href={`/${p.slug}/`}
              target="_blank"
              rel="noopener"
              key={p.slug}
            >
              <div className="p-preview">
                <div className="p-bar" aria-hidden="true">
                  <i /><i /><i />
                  <span>/{p.slug}</span>
                </div>
                <img
                  src={`/projects/${p.slug}.webp`}
                  alt={`${data.previewAlt} ${p.title}`}
                  width="960"
                  height="512"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="p-body">
                <span className="kicker">{p.category}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <div className="tags">{p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
                <span className="link">{data.openLabel} <Icon name="arrowUpRight" /></span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
