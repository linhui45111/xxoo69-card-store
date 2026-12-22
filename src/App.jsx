import "./style.css";

const services = [
  { title: "Software Development", text: "Custom websites, internal tools, dashboards, and focused business systems.", symbol: "▣" },
  { title: "AI Workflow Automation", text: "Practical AI workflows that reduce manual work and improve everyday operations.", symbol: "✦" },
  { title: "Cloud Infrastructure", text: "Reliable domain, DNS, email, hosting, deployment, and security setup.", symbol: "●" },
  { title: "Technical Consulting", text: "Clear technical direction for integrations, product setup, and improvement.", symbol: "◇" },
];

const steps = [
  ["01", "Discover", "We clarify your goals, audience, and the business problem to solve."],
  ["02", "Design", "We turn the direction into a clear structure, visual system, and practical plan."],
  ["03", "Build", "We develop, test, and refine the website, workflow, or system."],
  ["04", "Support", "We help you launch confidently and keep the solution useful over time."],
];

function Logo() {
  return <a className="logo" href="/"><span className="logo-mark">H</span><span>HSHB <b>Tech</b></span></a>;
}

function Header() {
  const current = window.location.pathname.replace(/\/+$/, "") || "/";
  const links = [["About", "/about"], ["Services", "/services"], ["Process", "/process"], ["Contact", "/contact"]];
  return <header className="header"><Logo /><nav>{links.map(([label, href]) => <a className={current === href ? "active" : ""} href={href} key={href}>{label}</a>)}</nav><a className="button button-small" href="/contact">Start a Project <span>↗</span></a></header>;
}

function Graphic({ className = "" }) {
  return <div className={0graphic ${className}0} aria-hidden="true"><i className="graphic-circle" /><i className="graphic-semicircle" /><i className="graphic-rectangle" /></div>;
}

function Footer() {
  return <footer className="footer"><div className="footer-top"><div><Logo /><p>Practical technology solutions for lasting business momentum.</p></div><div className="footer-links"><div><b>Navigate</b><a href="/about">About</a><a href="/services">Services</a><a href="/process">Process</a><a href="/contact">Contact</a></div><div><b>Services</b><span>Software Development</span><span>AI Workflow Automation</span><span>Cloud Infrastructure</span><span>Technical Consulting</span></div><div><b>Get in touch</b><a href="mailto:contact@hshbtech.com">contact@hshbtech.com</a><a href="mailto:support@hshbtech.com">support@hshbtech.com</a></div></div></div><div className="copyright"><span>© 2026 HSHB Tech. All rights reserved.</span><span>Privacy&nbsp; · &nbsp;Terms</span></div></footer>;
}

function PageIntro({ label, title, text }) {
  return <section className="page-intro"><span className="eyebrow">{label}</span><h1>{title}</h1><p>{text}</p></section>;
}

function Home() {
  return <>
    <section className="hero"><div className="hero-copy"><span className="eyebrow">Independent technology partner</span><h1>Technology that moves your business forward.</h1><p>We design and build practical technology solutions, from custom software to AI workflows and cloud infrastructure, that create real business momentum.</p><a className="button" href="/contact">Start a Project <span>→</span></a></div><Graphic /></section>
    <section className="service-strip">{services.map((service) => <span key={service.title}>{service.title}</span>)}</section>
    <section className="section capabilities"><div className="section-label">01 / Our capabilities</div><div className="section-heading"><h2>Useful technology, clearly delivered.</h2><p>We turn complex challenges into reliable, scalable solutions that help your business move faster and operate with confidence.</p></div><div className="capability-grid">{services.map((service) => <article className="capability" key={service.title}><span className="symbol">{service.symbol}</span><h3>{service.title}</h3><p>{service.text}</p><a href="/services">Learn more&nbsp; →</a></article>)}</div></section>
    <section className="section work"><div className="section-label">02 / Selected work</div><div className="section-heading"><h2>From first idea to working system.</h2><p>Every project is shaped around a clear business goal and a useful result.</p></div><div className="work-grid"><article><span>01</span><h3>Operations Workflow Automation</h3><p>AI-assisted workflows that reduce repetitive work and give teams more time for important decisions.</p><a href="/contact">Discuss a project&nbsp; →</a></article><article><span>02</span><h3>Scalable Cloud Platform</h3><p>A dependable cloud foundation that supports a growing digital product and its next phase.</p><a href="/contact">Discuss a project&nbsp; →</a></article></div></section>
    <section className="section process-preview"><div className="section-label">03 / Our process</div><div className="section-heading"><h2>A clear path from idea to lasting value.</h2><p>Simple, collaborative, and focused on getting to a useful outcome.</p></div><Steps /></section>
    <section className="cta"><div><span className="section-label">04 / Start a conversation</span><h2>Let’s build what’s next together.</h2><p>Tell us what you want to build, automate, or improve.</p></div><a className="button" href="/contact">Get in touch <span>↗</span></a></section>
  </>;
}

function Steps() { return <div className="steps">{steps.map(([number, title, text]) => <article key={number}><span className="step-number">{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div>; }

function About() { return <><PageIntro label="About HSHB Tech" title="A technology partner focused on real business impact." text="HSHB Tech is an independent technology partner helping small businesses and professional teams build practical digital systems, automate work, and move forward with confidence." /><section className="section two-column"><article className="panel"><span className="section-label">Our mission</span><h2>Make technology clear, useful, and ready for real life.</h2><p>We believe good technology should reduce friction. Our work connects thoughtful design with dependable implementation, so teams can spend less time fighting tools and more time moving their business forward.</p></article><article className="panel values"><span className="section-label">Our values</span><div><b>Impact</b><span>Deliver measurable business results.</span></div><div><b>Partnership</b><span>Work closely, with transparency and trust.</span></div><div><b>Quality</b><span>Build reliable, scalable, and future-ready solutions.</span></div><div><b>Simplicity</b><span>Make complex technology clear and practical.</span></div></article></section></>; }

function Services() { return <><PageIntro label="Services" title="End-to-end technology services for modern businesses." text="A focused set of services to help you build, automate, scale, and get more value from your technology." /><section className="section service-page-grid">{services.map((service) => <article className="service-large" key={service.title}><span className="symbol">{service.symbol}</span><h2>{service.title}</h2><p>{service.text}</p><a href="/contact">Talk about this service&nbsp; →</a></article>)}</section></>; }

function Process() { return <><PageIntro label="Process" title="A clear path from idea to lasting business value." text="A simple, collaborative process that keeps your goals, users, and business results at the center from start to finish." /><section className="section process-page"><Graphic className="graphic-small" /><Steps /></section></>; }

function Contact() { return <><PageIntro label="Contact" title="Let’s build what’s next together." text="Have a project in mind or a question about our services? Get in touch and we will help you find the next practical step." /><section className="section contact-layout"><div className="contact-details"><span className="section-label">Start a conversation</span><h2>Tell us where you want to go.</h2><p>For general inquiries, support, or business discussions, contact us through an official HSHB Tech address.</p><a className="email" href="mailto:contact@hshbtech.com">contact@hshbtech.com</a><a className="button" href="mailto:contact@hshbtech.com">Send an email <span>↗</span></a></div><form className="contact-form" onSubmit={(event) => event.preventDefault()}><label>Name<input placeholder="Your name" /></label><label>Company<input placeholder="Company name" /></label><label>Email<input type="email" placeholder="you@example.com" /></label><label>Message<textarea rows="5" placeholder="Tell us briefly about your project" /></label><button className="button" type="submit">Send Message <span>↗</span></button></form></section></>; }

function Legal({ title }) { return <><PageIntro label={title} title={title} text="This page contains the current HSHB Tech website information." /><section className="section legal"><article className="panel"><h2>{title}</h2><p>For questions about this website, please contact contact@hshbtech.com.</p></article></section></>; }

function App() { const path = window.location.pathname.replace(/\/+$/, "") || "/"; const pages = { "/": <Home />, "/about": <About />, "/services": <Services />, "/process": <Process />, "/contact": <Contact />, "/privacy": <Legal title="Privacy Policy" />, "/terms": <Legal title="Terms" />, "/security": <Legal title="Security" /> }; return <div className="app"><Header /><main>{pages[path] || <Home />}</main><Footer /></div>; }

export default App;
