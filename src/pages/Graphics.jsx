import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { PageHero, CTA } from "../components/Sections";
import { graphicsServices, contactInfo } from "../data";

const CATEGORIES = ["All", "Brand Identity", "Corporate & Print", "Digital & Marketing"];

export default function Graphics() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const visibleItems =
    selectedCategory === "All"
      ? graphicsServices
      : graphicsServices.filter((item) => item.category === selectedCategory);

  return (
    <>
      <PageHero
        eyebrow="GRAPHICS & BRANDING"
        title="Creative designs that give your brand a clear identity."
        text="From logos, company profiles and annual reports to flyers, stationery and social media visuals—explore our graphic design services."
      />
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">DESIGN SERVICES</span>
              <h2>What we design for you</h2>
              <p>
                Every design is crafted to reflect your brand, communicate
                clearly and look crisp across both print and digital platforms.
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

          <div
            className="filter-bar"
            role="tablist"
            aria-label="Filter graphic design services"
          >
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
            {visibleItems.map(
              ({ icon: Icon, category, title, description, deliverables }) => {
                const requestHref = `/request?service=${encodeURIComponent(
                  "Graphics & Branding"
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
                      {deliverables.map((item) => (
                        <li key={item}>
                          <CheckCircle2 size={15} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <Link to={requestHref} className="text-link">
                      Request this design <ArrowRight size={15} />
                    </Link>
                  </article>
                );
              }
            )}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container narrow">
          <span className="eyebrow">OUR DESIGN PROCESS</span>
          <h2>Simple collaboration from concept to final files.</h2>
          <div className="process-list">
            {[
              "Share your brand details, content and preferred style",
              "We create initial concepts and layout drafts for review",
              "Refinements based on your feedback until you're happy",
              "Delivery in print-ready and web-ready formats (PDF, PNG, SVG, AI)",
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
          title="Need custom branding or print materials?"
          text="Tell us what you are creating and we'll help bring your visual identity together."
        />
      </div>
    </>
  );
}
