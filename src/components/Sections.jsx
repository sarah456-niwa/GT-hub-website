import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { services } from "../data";

export function PageHero({ eyebrow, title, text }) {
  return <section className="page-hero"><div className="container"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{text}</p></div></section>;
}
export function ServiceGrid({ limit }) {
  const items = limit ? services.slice(0, limit) : services;
  return (
    <div className="service-grid">
      {items.map(({ icon: Icon, title, text, path, linkText }) => {
        const destination =
          path || `/request?service=${encodeURIComponent(title)}`;
        return (
          <Link className="service-card" to={destination} key={title}>
            <div className="icon-box">
              <Icon size={24} />
            </div>
            <h3>{title}</h3>
            <p>{text}</p>
            <span className="text-link">
              {linkText || "Learn more"} <ArrowRight size={15} />
            </span>
          </Link>
        );
      })}
    </div>
  );
}
export function CTA({ title="Ready to bring your idea to life?", text="Tell us what you need. Let's find the right digital solution for you." }) {
  return <section className="cta"><div><span className="eyebrow light">LET'S WORK TOGETHER</span><h2>{title}</h2><p>{text}</p></div><Link className="btn btn-white" to="/request">Request a service <ArrowRight size={17}/></Link></section>;
}
export function CheckList({ items }) { return <ul className="check-list">{items.map(x => <li key={x}><CheckCircle2 size={18}/>{x}</li>)}</ul>; }