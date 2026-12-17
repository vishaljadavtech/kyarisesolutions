import Image from "next/image";
import TransitionLink from "@/components/ui/TransitionLink";
import PhoneScreens from "@/components/projects/PhoneScreens";
import { featuredProjects } from "@/data/projects";

// Case study layout shared by all featured projects. Sections appear only when
// the project has content for them.
export default function CaseStudy({ project }) {
  const index = featuredProjects.findIndex((item) => item.slug === project.slug);
  const previous = featuredProjects[(index - 1 + featuredProjects.length) % featuredProjects.length];
  const next = featuredProjects[(index + 1) % featuredProjects.length];

  return (
    <article>
      <header className="container case-hero">
        <p className="eyebrow">Case study</p>
        <h1 className="case-hero__title">{project.name}</h1>
        <div className="case-hero__meta">
          <span>{project.category}</span>
          {project.liveUrl ? <span>{project.liveUrlLabel}</span> : null}
        </div>
        <p className="lead">{project.summary}</p>
        <div className="hero__actions">
          {project.liveUrl ? (
            <a href={project.liveUrl} className="btn btn--accent" target="_blank" rel="noopener noreferrer">
              Visit {project.liveUrlLabel}
            </a>
          ) : null}
          <TransitionLink href="/contact" className="btn btn--ghost">
            Start a similar project
          </TransitionLink>
        </div>
      </header>

      <div className="container">
        <Visual project={project} />

        <section className="case-block" aria-labelledby="objectives">
          <h2 id="objectives">Objectives</h2>
          <ol className="case-list">
            {project.objectives.map((item, i) => (
              <li key={item}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {item}
              </li>
            ))}
          </ol>
        </section>

        <section className="case-block" aria-labelledby="solution">
          <h2 id="solution">Solution</h2>
          <div className="case-block__body">
            <p>{project.solution}</p>
          </div>
        </section>

        <section className="case-block" aria-labelledby="features">
          <h2 id="features">Features</h2>
          <ul className="case-list">
            {project.features.map((item, i) => (
              <li key={item}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="case-block" aria-labelledby="stack">
          <h2 id="stack">Technology</h2>
          <ul className="case-stack">
            {project.stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          {project.disclaimer ? <p className="disclaimer">{project.disclaimer}</p> : null}
        </section>
      </div>

      <nav className="container case-nav" aria-label="More case studies">
        <TransitionLink href={`/projects/${previous.slug}`} className="case-prev">
          <span>Previous project</span>
          <strong>{previous.name}</strong>
        </TransitionLink>
        <TransitionLink href={`/projects/${next.slug}`} className="case-next">
          <span>Next project</span>
          <strong>{next.name}</strong>
        </TransitionLink>
      </nav>

      <section className="container case-cta" aria-labelledby="case-cta-title">
        <h2 id="case-cta-title">Have a product in mind?</h2>
        <div>
          <TransitionLink href="/contact" className="btn btn--accent">
            Tell us about it
          </TransitionLink>
        </div>
      </section>
    </article>
  );
}

function Visual({ project }) {
  const { visual } = project;

  if (visual.kind === "browser") {
    return (
      <div className="case-hero__media case-hero__media--browser">
        <div className="browser">
          <div className="browser__bar" aria-hidden="true">
            <i />
            <i />
            <i />
            <span className="browser__url">{project.liveUrlLabel}</span>
          </div>
          <div className="browser__screen">
            <Image
              quality={92}
              src={visual.image}
              alt={visual.alt}
              width={visual.width}
              height={visual.height}
              priority
              sizes="(min-width: 1400px) 1300px, 100vw"
              style={{ width: "100%", height: "auto" }}
            />
          </div>
        </div>
      </div>
    );
  }

  if (visual.kind === "phone") {
    return (
      <div className="case-block" style={{ paddingTop: 0 }}>
        <div className="case-gallery">
          <PhoneScreens screens={visual.screens} label={project.name} />
          <ol className="case-gallery__list">
            {visual.screens.map((screen) => (
              <li key={screen.src}>
                <Image
                  quality={92}
                  src={screen.src}
                  alt={screen.alt}
                  width={540}
                  height={1170}
                  sizes="(min-width: 900px) 20vw, 45vw"
                  style={{ width: "100%", height: "auto" }}
                />
              </li>
            ))}
          </ol>
        </div>
      </div>
    );
  }

  return (
    <div className="case-gallery">
      <div className="photo-grid photo-grid--case">
        {visual.images.map((item, i) => (
          <figure key={item.src} className={`photo-grid__item photo-grid__item--${i}`}>
            <Image
              quality={92}
              src={item.src}
              alt={item.alt}
              width={item.width}
              height={item.height}
              sizes="(min-width: 900px) 33vw, 100vw"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </figure>
        ))}
        <div className="photo-grid__logo">
          <Image
  quality={92} src={project.logo.src} alt={project.logo.alt} width={460} height={460} sizes="200px" style={{ width: "100%", height: "auto" }} />
        </div>
      </div>
    </div>
  );
}
