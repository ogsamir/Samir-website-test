import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, ArrowRight, Globe2, Layers3, Gamepad2, Check, Plus, Minus } from "lucide-react";
import { useEffect, useState } from "react";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Samir Joshi — Websites & Digital Services" },
    { name: "description", content: "Website creation, website sales, and game top-ups by Samir Joshi. Explore services and start a conversation about your next project." },
    { property: "og:title", content: "Samir Joshi — Websites & Digital Services" },
    { property: "og:description", content: "A website for your next chapter. Explore Samir Joshi’s website and digital services." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

function Index() {
  const [briefOpen, setBriefOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return (
    <div className="portfolio">
      <header className="site-header wrap">
        <a className="wordmark" href="#home" aria-label="Samir Joshi home">Samir Joshi<span>.</span></a>
        <nav aria-label="Main navigation"><a href="#services">Services</a><a href="#work">Work</a><a href="#about">About me</a><a className="nav-contact" href="#contact">Let’s talk <ArrowUpRight size={16} /></a></nav>
      </header>
      <main>
        <section className="hero wrap" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="tiny-dot" /> FREELANCE WEB & DIGITAL SERVICES</p>
            <h1>A website for<br />your next<br /><span>chapter.</span></h1>
            <p className="hero-description">Hi, I’m Samir. I create and sell websites for businesses and people with something to share.</p>
            <div className="hero-actions"><a className="primary-link" href="#contact">Let’s discuss your project <ArrowUpRight size={19} /></a><a className="text-link" href="#services">Explore services <ArrowRight size={17} /></a></div>
            <p className="hero-note availability"><span className="tiny-dot" /> Accepting new website projects</p>
          </div>
          <div className="hero-art" aria-label="Illustrative website design, not a client project">
            <div className="art-grid" />
            <div className="art-label"><span className="tiny-dot" /> FROM AN IDEA TO A WEBSITE</div>
            <div className="browser-card">
              <div className="browser-bar"><div className="browser-dots"><i /><i /><i /></div><span>your-next-chapter.com</span><Globe2 size={12} /></div>
              <div className="concept-site"><div className="concept-nav"><strong>next<span>chapter</span></strong><span>Ideas. Made real. <ArrowUpRight size={12} /></span></div><div className="concept-body"><p>A NEW BEGINNING</p><h2>Good ideas<br />deserve a<br /><em>great home.</em></h2><span className="concept-button">Discover what’s next <ArrowUpRight size={12} /></span></div><div className="concept-orbit"><div /><div /><div /><span /></div><div className="concept-footer">YOUR VISION. YOUR SPACE.<span>01 — 03</span></div></div>
            </div>
            <div className="floating-note"><span className="check-circle"><Check size={17} /></span><div><strong>Your idea, brought online.</strong><span>Let’s create your next chapter.</span></div></div>
            <span className="concept-caption">WEBSITE DESIGN CONCEPT</span>
          </div>
        </section>
        <div className="service-strip"><div className="wrap"><span>Websites with purpose.</span><span>Business websites <Plus size={14} /></span><span>Personal websites <Plus size={14} /></span><span>Digital services <ArrowUpRight size={15} /></span></div></div>
        <section className="services wrap section-space" id="services"><div className="section-heading"><div><p className="eyebrow">01 / WHAT I DO</p><h2>How I can help.</h2></div><p>From your next website to your next game.<br />Explore my services below.</p></div><div className="service-cards">
          <article className="service-card"><div className="card-top"><Globe2 size={26} strokeWidth={1.5} /><span>01</span></div><h3>Website creation</h3><p>A website built around your idea. A place to introduce your business, showcase your work, or share what you do.</p><a href="#contact">Discuss your website <ArrowUpRight size={18} /></a></article>
          <article className="service-card"><div className="card-top"><Layers3 size={26} strokeWidth={1.5} /><span>02</span></div><h3>Website sales</h3><p>Looking to buy a website? Tell me what you need, and let’s discuss a website that suits your goals.</p><a href="#contact">Find your website <ArrowUpRight size={18} /></a></article>
          <article className="service-card"><div className="card-top"><Gamepad2 size={26} strokeWidth={1.5} /><span>03</span></div><h3>Game top-ups</h3><p>Top-ups for Free Fire, PUBG, Roblox, and MLBB. Get in touch to ask about the package you need.</p><a href="#contact">Ask about top-ups <ArrowUpRight size={18} /></a></article>
        </div></section>
        <section className="work-section wrap section-space" id="work">
          <div className="section-heading"><div><p className="eyebrow">02 / SELECTED PROJECTS</p><h2>A little of my work.</h2></div><p>Two examples from my project collection.</p></div>
          <div className="project-grid">
            <article className="project-card"><div className="project-visual music-visual" aria-hidden="true"><span className="project-small-label">SHRESTHA MUSIC CENTER</span><div className="record-art">♪</div><strong>Good sound.<br />Good company.</strong></div><div className="project-description"><span className="eyebrow">BUSINESS WEBSITE</span><h3>Shrestha Music Center</h3><p>A local music and electronics store website with product categories, store information, and contact options.</p><span className="project-link-note">Public project link coming soon</span></div></article>
            <article className="project-card"><div className="project-visual interactive-visual" aria-hidden="true"><span className="project-small-label">INTERACTIVE WEB EXPERIENCE</span><div className="interaction-art"><Gamepad2 size={64} strokeWidth={1} /><span /><span /></div><strong>Virtual Hookah</strong></div><div className="project-description"><span className="eyebrow">INTERACTIVE PROJECT</span><h3>Virtual Hookah</h3><p>A camera-based web experiment using hand and face detection to control a virtual hookah experience.</p><span className="project-link-note">Public project link coming soon</span></div></article>
          </div>
          <p className="project-caption">Illustrative project artwork. Descriptions are based on the website files provided.</p>
          <a className="text-link" href="https://github.com/ogsamir/Samir-website-test" target="_blank" rel="noopener noreferrer">Visit my GitHub repository <ArrowUpRight size={17} /></a>
        </section>
        <section className="about-section" id="about"><div className="wrap about-inner"><div><p className="eyebrow">03 / THE PERSON BEHIND THE WORK</p><h2>Hello,<br />I’m Samir Joshi<span>.</span></h2></div><div className="about-copy"><p>I’m a freelance website creator helping people bring their ideas online.</p><p>I create and sell websites for local businesses, creators, and online businesses. My approach starts with understanding what you want to share and what your website needs to do. I also offer top-ups for Free Fire, PUBG, Roblox, and MLBB.</p><a className="text-link" href="#contact">Let’s talk about your idea <ArrowUpRight size={18} /></a></div></div></section>
        <section className="contact wrap section-space" id="contact"><p className="eyebrow">04 / YOUR NEXT CHAPTER STARTS HERE</p><h2>Have a project<br />in mind<span>?</span></h2><p>Tell me what you’d like to create.<br />Contact me for a website or game top-up quote.</p><a className="primary-link contact-email" href="mailto:itsmesamir112@gmail.com?subject=Website%20project%20enquiry">Email me about your project <ArrowUpRight size={19} /></a><a className="email-address" href="mailto:itsmesamir112@gmail.com">itsmesamir112@gmail.com</a><a className="whatsapp-number text-link" href="https://wa.me/9779807652321?text=Hi%20Samir%2C%20I%27d%20like%20to%20discuss%20a%20project." target="_blank" rel="noopener noreferrer">Chat on WhatsApp <ArrowUpRight size={16} /></a>{ready && <button className="brief-toggle" aria-expanded={briefOpen} aria-controls="project-brief" onClick={() => setBriefOpen(!briefOpen)}>What to include in your project request {briefOpen ? <Minus size={18} /> : <Plus size={18} />}</button>}{briefOpen && <div id="project-brief" className="brief-content"><p>To help me understand your project, prepare:</p><ul><li>A short introduction to your business or idea.</li><li>The pages and features you’d like.</li><li>Your budget and preferred timeline.</li><li>A website you like, if you have one.</li></ul><p>This checklist does not send a request. Use the email link above to send your project details.</p></div>}</section>
      </main>
      <footer className="wrap site-footer"><span>Samir Joshi<span className="footer-dot">.</span></span><p>Websites & digital services.</p><a href="#home">Back to top <ArrowUpRight size={15} /></a></footer>
    </div>
  );
}
