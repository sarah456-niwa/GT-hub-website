import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { PageHero, CTA } from "../components/Sections";
import { assetUrl, projects } from "../data";

export default function Portfolio() {
  return (
    <>
      <PageHero
        eyebrow="OUR PORTFOLIO"
        title="Our work speaks for itself."
        text="A selection of projects, prototypes and creative work. Replace these sample project panels with your approved screenshots and case studies."
      />
      <section className="section">
        <div className="container">
          <div className="project-grid portfolio-grid">
            {projects.map((p, i) => (
              <article className="project-card" key={p.title}>
                {p.image ? (
                  <div className="project-visual project-visual-img">
                    <span>{p.type}</span>
                    <img src={assetUrl(p.image)} alt={p.title} />
                  </div>
                ) : (
                  <div className={`project-visual visual-${i + 1}`}>
                    <span>{p.type}</span>
                    <div className="visual-window">
                      <i></i>
                      <i></i>
                      <i></i>
                      <b>{p.code}</b>
                    </div>
                  </div>
                )}
                <div className="project-info">
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <div className="project-card-footer">
                    <span className="tag">{p.type}</span>
                    {p.link && (
                      <Link to={p.link} className="text-link">
                        {p.linkLabel || "View more"} <ArrowRight size={15} />
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <div className="container">
        <CTA
          title="Have a project in mind?"
          text="Let's discuss what you want to build and how we can help."
        />
      </div>
    </>
  );
}
