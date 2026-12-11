import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Code2, Globe, Smartphone, Sparkles } from "lucide-react";
import { assetUrl, services, projects } from "../data";
import { ServiceGrid, CTA } from "../components/Sections";

export default function Home() {
  return <>
    <section className="hero hero-photo" style={{ "--hero-bg": `url("${assetUrl("tech%20pic.jpeg")}")` }}><div className="container hero-grid">
      <div className="hero-copy"><span className="eyebrow"><Sparkles size={15}/> TECHNOLOGY • DESIGN • DIGITAL SOLUTIONS</span>
        <h1>Building digital solutions.<br/><span>Simplifying your world.</span></h1>
        <p>We design, develop and support innovative software and digital solutions for individuals, businesses and organizations.</p>
        <div className="hero-actions"><Link className="btn" to="/services">Explore our services <ArrowRight size={17}/></Link><Link className="btn btn-outline hero-btn-outline" to="/contact">Contact us</Link></div>
        <div className="hero-proof"><span><Code2/> Software</span><span><Globe/> Websites</span><span><Smartphone/> Apps</span></div>
      </div>
      <div className="hero-art"><img className="hero-mobile-photo" src={assetUrl("tech%20pic.jpeg")} alt="Global TechHub workspace"/><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="floating-card"><span className="code-mark">&lt;/&gt;</span><b>Ideas into solutions</b><small>Design · Develop · Deliver</small></div><div className="art-circle"><Code2 size={86}/></div><div className="mini-card">Digital transformation <ArrowUpRight size={17}/></div></div>
    </div></section>
    <section className="section"><div className="container"><div className="section-heading"><div><span className="eyebrow">WHAT WE DO</span><h2>Solutions for a digital world</h2><p>From a first idea to a complete digital product, we help you make it happen.</p></div><Link className="text-link" to="/services">View all services <ArrowRight size={16}/></Link></div><ServiceGrid limit={6}/></div></section>
    <section className="section section-soft"><div className="container split"><div><span className="eyebrow">WHY GLOBAL TECHHUB</span><h2>Technology made practical.</h2><p className="lead">We believe technology should solve real problems, make work easier and create opportunities.</p><ul className="check-list"><li>Solutions shaped around your needs</li><li>Clear communication throughout the process</li><li>Support from idea to delivery</li></ul><Link className="btn" to="/about">Get to know us <ArrowRight size={16}/></Link></div><div className="stats-panel"><div><strong>01</strong><span>Understand your needs</span></div><div><strong>02</strong><span>Plan the right solution</span></div><div><strong>03</strong><span>Design and develop</span></div><div><strong>04</strong><span>Support and improve</span></div></div></div></section>
    <section className="section"><div className="container"><div className="section-heading"><div><span className="eyebrow">SELECTED WORK</span><h2>Ideas brought to life</h2><p>A glimpse of projects and concepts across different digital spaces.</p></div><Link className="text-link" to="/portfolio">Explore portfolio <ArrowRight size={16}/></Link></div><div className="project-grid">{projects.slice(0,3).map((p,i)=><article className="project-card" key={p.title}><div className={`project-visual visual-${i+1}`}><span>{p.type}</span><div className="visual-window"><i></i><i></i><i></i><b>{p.code}</b></div></div><div className="project-info"><h3>{p.title}</h3><p>{p.description}</p></div></article>)}</div></div></section>
    <section className="section section-blue"><div className="container app-promo"><div><span className="eyebrow">NEED A LITTLE DIGITAL HELP?</span><h2>Online application assistance</h2><p>We can guide you through selected online applications, document preparation and digital processes.</p><Link className="btn" to="/applications">Explore application support <ArrowRight size={16}/></Link></div><div className="app-promo-icon"><span>Apply</span><ArrowUpRight size={54}/></div></div></section>
    <div className="container"><CTA/></div>
  </>;
}