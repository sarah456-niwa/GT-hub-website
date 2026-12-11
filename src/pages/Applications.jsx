import {
  BriefcaseBusiness,
  IdCard,
  ReceiptText,
  GraduationCap,
  FileText,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import { CTA } from "../components/Sections";
import { assetUrl } from "../data";

const items = [
  [
    "Job application assistance",
    BriefcaseBusiness,
    "Guidance with finding vacancies, preparing application documents and completing online forms.",
  ],
  [
    "Passport application guidance",
    IdCard,
    "Help understanding the official process, requirements and online steps.",
  ],
  [
    "TIN registration assistance",
    ReceiptText,
    "Guidance on the information and steps involved in applying for a Tax Identification Number.",
  ],
  [
    "Scholarship applications",
    GraduationCap,
    "Support organizing documents and preparing scholarship application submissions.",
  ],
  [
    "University applications",
    FileText,
    "Help navigating application requirements, forms and supporting documents.",
  ],
];

export default function Applications() {
  return (
    <>
      <section className="page-hero page-hero-curved">
        <svg
          width="0"
          height="0"
          aria-hidden="true"
          style={{ position: "absolute" }}
        >
          <defs>
            <clipPath id="appSideCurve" clipPathUnits="objectBoundingBox">
              <path d="M 0.14,0 L 0.94,0 Q 1,0 1,0.06 L 1,0.94 Q 1,1 0.94,1 L 0.04,1 C 0.15,0.68 0.01,0.32 0.14,0 Z" />
            </clipPath>
          </defs>
        </svg>

        <div className="container page-hero-curved-grid">
          <div className="page-hero-copy">
            <span className="eyebrow">ONLINE APPLICATION ASSISTANCE</span>
            <h1>Get help with your online applications.</h1>
            <p>
              If an online process feels confusing or time-consuming, we can
              guide you through the steps and help you prepare.
            </p>
          </div>
          <div className="page-hero-curved-media">
            <img
              src={assetUrl("Stressed%20with%20online%20application.jpeg")}
              alt="Getting help with stressful online applications"
            />
            <svg
              className="curve-stroke"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M 14,0 C 1,32 15,68 4,100"
                fill="none"
                stroke="#ffffff"
                strokeWidth="4"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="notice">
            <b>Our commitment to your privacy</b>
            <p>
              We provide guidance using official channels. Never share your
              passwords or one-time verification codes with anyone. Government
              fees, where applicable, are separate from our assistance fees.
            </p>
          </div>
          <div className="application-grid">
            {items.map(([title, Icon, text]) => (
              <article className="application-card" key={title}>
                <div className="icon-box">
                  <Icon />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
                <Link
                  to={`/request?service=${encodeURIComponent(
                    "Online Application Assistance"
                  )}`}
                  className="text-link"
                >
                  Request assistance <ArrowRight size={15} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container narrow">
          <span className="eyebrow">OUR PROCESS</span>
          <h2>Simple support, step by step.</h2>
          <div className="process-list">
            {[
              "Choose the application you need help with",
              "Tell us what stage you are at",
              "We explain the next steps and requirements",
              "You complete and submit through the official channel",
            ].map((x, i) => (
              <div className="process-item" key={x}>
                <b>0{i + 1}</b>
                <span>{x}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container">
        <CTA
          title="Not sure where to begin?"
          text="Tell us what you are trying to apply for and we'll guide you on the next step."
        />
      </div>
    </>
  );
}
