import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { CTA } from "../components/Sections";
import { assetUrl, businessSystems, contactInfo } from "../data";

const CATEGORIES = ["All", "Core Operations", "Finance & Sales", "Sector & Specialized"];

export default function BusinessSystems() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const visibleSystems =
    selectedCategory === "All"
      ? businessSystems
      : businessSystems.filter((s) => s.category === selectedCategory);

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-split">
          <div>
            <span className="eyebrow">BUSINESS SYSTEMS</span>
            <h1>Smart systems built for how you work.</h1>
            <p>
              Explore CRM, Stock &amp; Inventory, HR, M&amp;E, POS and
              specialized digital platforms designed to streamline operations,
              cut manual work and give you clear visibility.
            </p>
          </div>
          <div className="page-hero-media">
            <img
              src={assetUrl("Manage%20systems%20digitally%20not%20manually.jpeg")}
              alt="Manage business systems digitally instead of manually"
            />
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">SYSTEM CATALOG</span>
              <h2>All possible business systems</h2>
              <p>
                Choose a ready-to-tailor system below or tell us what your
                organization needs—we build both modular and fully custom
                systems.
              </p>
            </div>
            <a
              className="btn btn-whatsapp btn-small"
              href={contactInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={16} /> Discuss on WhatsApp
            </a>
          </div>

          <div className="filter-bar" role="tablist" aria-label="Filter business systems">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={
                  selectedCategory === category
                    ? "filter-pill active"
                    : "filter-pill"
                }
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="application-grid">
            {visibleSystems.map(({ icon: Icon, category, title, description, features }) => {
              const requestHref = `/request?service=${encodeURIComponent(
                "Business Systems"
              )}&system=${encodeURIComponent(title)}`;

              return (
                <article className="application-card system-card" key={title}>
                  <div className="system-card-top">
                    <div className="icon-box">
                      <Icon size={24} />
                    </div>
                    <span className="tag">{category}</span>
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <ul className="system-features">
                    {features.map((feat) => (
                      <li key={feat}>
                        <CheckCircle2 size={15} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to={requestHref} className="text-link">
                    Request this system <ArrowRight size={15} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container narrow">
          <span className="eyebrow">HOW WE DEPLOY YOUR SYSTEM</span>
          <h2>From workflow assessment to live support.</h2>
          <div className="process-list">
            {[
              "Assess your business processes, users and reporting needs",
              "Configure or build the modules tailored to your operations",
              "Migrate your existing records and train your team",
              "Provide ongoing maintenance, backups and feature updates",
            ].map((step, i) => (
              <div className="process-item" key={step}>
                <b>0{i + 1}</b>
                <span>{step}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container">
        <CTA
          title="Don't see the exact system you need?"
          text="Tell us how your business operates and we will design a custom digital system around your exact workflow."
        />
      </div>
    </>
  );
}

