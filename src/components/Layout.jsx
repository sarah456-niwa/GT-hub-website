import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, ArrowUpRight, Facebook, Instagram, Linkedin, MessageCircle } from "lucide-react";
import { assetUrl, contactInfo } from "../data";

const links = [
  ["Home", "/"], ["About Us", "/about"], ["Services", "/services"],
  ["Portfolio", "/portfolio"], ["Online Applications", "/applications"], ["Contact", "/contact"]
];

export function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <div className="container nav-wrap">
      <Link to="/" className="brand" onClick={() => setOpen(false)}>
        <img src={assetUrl("logo.webp")} alt="Global TechHub logo" />
      </Link>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <nav className={open ? "nav-links show" : "nav-links"}>
        {links.map(([label, path]) => <NavLink key={path} to={path} end={path === "/"} onClick={() => setOpen(false)}>{label}</NavLink>)}
        <Link className="btn btn-small" to="/request" onClick={() => setOpen(false)}>Request a Service <ArrowUpRight size={16} /></Link>
      </nav>
    </div>
  </header>;
}

export function Footer() {
  return <footer className="footer">
    <div className="container footer-grid">
      <div><img className="footer-logo" src={assetUrl("logo.webp")} alt="Global TechHub" /><p>Technology that helps people and businesses move forward.</p></div>
      <div><h4>Explore</h4><Link to="/about">About us</Link><Link to="/services">Our services</Link><Link to="/business-systems">Business systems</Link><Link to="/graphics">Graphics &amp; branding</Link><Link to="/portfolio">Portfolio</Link><Link to="/applications">Online applications</Link></div>
      <div><h4>Get in touch</h4><a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a><a href={contactInfo.whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp us ({contactInfo.whatsappDisplay})</a><span>{contactInfo.location}</span></div>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} Global TechHub. All rights reserved.</span><div className="socials"><a href="#" aria-label="Facebook"><Facebook size={17}/></a><a href="#" aria-label="Instagram"><Instagram size={17}/></a><a href="#" aria-label="LinkedIn"><Linkedin size={17}/></a></div></div>
  </footer>;
}

export default function Layout({ children }) {
  return <>
    <Header />
    {children}
    <Footer />
    <a
      className="whatsapp-float"
      href={contactInfo.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      title={`Chat on WhatsApp (${contactInfo.whatsappDisplay})`}
      aria-label={`Chat on WhatsApp (${contactInfo.whatsappDisplay})`}
    >
      <MessageCircle size={26} />
    </a>
  </>;
}