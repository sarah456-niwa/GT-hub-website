import { useEffect } from "react";
import { Routes, Route, useLocation, Link } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import BusinessSystems from "./pages/BusinessSystems";
import Graphics from "./pages/Graphics";
import Portfolio from "./pages/Portfolio";
import Applications from "./pages/Applications";
import Request from "./pages/Request";
import Contact from "./pages/Contact";
function ScrollToTop(){const {pathname}=useLocation();useEffect(()=>{window.scrollTo(0,0);},[pathname]);return null;}
function NotFound(){return <main className="section container"><h1>Page not found</h1><Link to="/">Return home</Link></main>}
export default function App(){return <Layout><ScrollToTop/><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/services" element={<Services/>}/><Route path="/business-systems" element={<BusinessSystems/>}/><Route path="/graphics" element={<Graphics/>}/><Route path="/portfolio" element={<Portfolio/>}/><Route path="/applications" element={<Applications/>}/><Route path="/request" element={<Request/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/></Routes></Layout>}