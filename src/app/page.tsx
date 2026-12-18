import Link from "next/link";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { projects } from "@/data/projects";
import Terminal from "@/components/Terminal";
import MotionEffects from "@/components/MotionEffects";

const skills = [
  { group: "LANGUAGES", items: ["Python", "JavaScript", "TypeScript", "C"] },
  { group: "WEB", items: ["React", "Next.js", "HTML", "CSS", "Tailwind CSS"] },
  { group: "TOOLS", items: ["Git", "GitHub", "VS Code", "Ollama", "Figma"] },
  { group: "INTERESTS", items: ["Local AI", "Automation", "Product building", "Electronics"] }
];

function ProjectPreview({ kind }: { kind: string }) {
  if (kind === "fuel") return <div className="preview-ui fuel-ui"><div className="preview-top"><b>FUEL / OVERVIEW</b><span>•••</span></div><div className="preview-metrics"><div><small>TOTAL DISTANCE</small><strong>2,480 <em>km</em></strong></div><div><small>AVG. EFFICIENCY</small><strong>18.6 <em>km/l</em></strong></div></div><div className="chart-bars">{[35,58,44,76,53,89,66,96,72,84,61,100].map((height,i)=><i key={i} style={{height:height+"%"}} />)}</div><div className="preview-foot"><span>MONTHLY FUEL SPEND</span><b>TRACKED, NOT GUESSED.</b></div></div>;
  if (kind === "cv") return <div className="preview-ui cv-ui"><div className="cv-sheet"><div className="cv-line cv-name" /><div className="cv-line cv-sub" /><div className="cv-rule" /><div className="cv-line" /><div className="cv-line short" /><div className="cv-gap" /><div className="cv-line" /><div className="cv-line medium" /><div className="cv-gap" /><div className="cv-line" /><div className="cv-line short" /><div className="cv-stamp">JOEX / CV</div></div></div>;
  if (kind === "voice") return <div className="preview-ui voice-ui"><div className="voice-orb"><span /><span /><span /><span /><span /></div><p>WILLIAM-1 / LISTENING</p><div className="voice-wave">{Array.from({length:31},(_,i)=><i key={i} style={{height:(12+Math.abs(Math.sin(i*1.7))*72)+"%"}} />)}</div><small>LOCAL FIRST. CLOUD WHEN NEEDED.</small></div>;
  return <div className="preview-ui pos-ui"><div className="pos-receipt"><b>KADAI / BILL #0042</b><div className="pos-dash" /><span>Rice × 2</span><span>Milk × 1</span><span>Oil × 1</span><div className="pos-dash" /><strong>TOTAL　 ₹ 460.00</strong><small>THANK YOU. COME AGAIN.</small></div></div>;
}

export default function Home() {
  return <main>
    <MotionEffects />
    <div className="ambient-background" aria-hidden="true"><span /><span /><span /></div>
    <div className="top-strip"><span>INDEPENDENT DEVELOPER / INDIA</span><span>NO TEMPLATE PERSONALITY INCLUDED <b>✳</b></span></div>
    <header className="nav shell"><Link href="#home" className="brand" aria-label="Judo home">J<span>.</span></Link><nav aria-label="Main navigation"><a href="#work">WORK</a><a href="#about">ABOUT</a><a href="#stack">STACK</a><a href="#contact">CONTACT</a></nav><a className="nav-availability" href="#contact"><i /> OPEN TO INTERNSHIPS</a></header>

    <section className="hero shell" id="home">
      <div className="mario-world" aria-hidden="true">
        <div className="mario-cloud cloud-one"><i /><i /><i /></div>
        <div className="mario-cloud cloud-two"><i /><i /><i /></div>
        <div className="mario-cloud cloud-three"><i /><i /><i /></div>
        <div className="mario-hill hill-back" />
        <div className="mario-hill hill-front" />
        <div className="mario-bush bush-one" /><div className="mario-bush bush-two" />
        <div className="mario-brick brick-one">?</div><div className="mario-brick brick-two">▦</div>
        <div className="mario-pipe"><span /></div>
        <div className="mario-ground"><span /></div>
      </div>
      <div className="hero-meta"><span>PORTFOLIO / 2026</span><span>ECE STUDENT × DEVELOPER</span></div>
      <div className="hero-title-wrap">
        <div className="hero-copy"><p className="hero-overline">HELLO, INTERNET. TRY TO KEEP UP.</p><h1>I BUILD<br /><span>THINGS.</span><sup>™</sup></h1><div className="hero-aside"><span className="asterisk">✳</span><p>Sometimes they work.<br />Usually they slap.</p></div></div>

      </div>
      <div className="hero-bottom"><p>I&apos;m Judo — an engineering student who likes turning questionable ideas into useful software. Less pitch deck. More working product.</p><div className="hero-actions"><a className="button button-dark" href="#work">EXPLORE THE WORK <ArrowDown size={16} /></a><a className="text-link" href="https://github.com/JudoJoelSingh" target="_blank" rel="noreferrer">GITHUB <ArrowUpRight size={15} /></a></div></div>
      <div className="hero-index"><span>01 — SELECTED WORK</span><span>SCROLL TO INSPECT THE DAMAGE ↓</span></div>
    </section>

    <section className="work-section section-pad" id="work"><div className="shell">
      <div className="section-heading" data-reveal><div><p className="eyebrow">01 / PROOF OF WORK</p><h2>LESS TALK.<br /><span>MORE SHIPPING.</span></h2></div><p className="section-note">A few things I&apos;ve built, am building, or refuse to stop thinking about.</p></div>
      <div className="project-grid">{projects.map((project)=><article className={"project-card accent-"+project.accent} key={project.number} data-reveal>
        <div className="project-preview"><ProjectPreview kind={project.kind} /><span className="project-number">{project.number} / 04</span></div>
        <div className="project-info"><div className="project-meta"><span>{project.category}</span><span className={"status status-"+project.status.toLowerCase()}><i />{project.status}</span></div><h3>{project.name}</h3><p>{project.description}</p><div className="tag-row">{project.stack.map((tag)=><span key={tag}>{tag}</span>)}</div>
          <div className="project-links">{project.href ? <a href={project.href} target="_blank" rel="noreferrer">LIVE PROJECT <ArrowUpRight size={15} /></a> : <span className="coming-soon">IN THE WORKSHOP</span>}<a href={project.repo} target="_blank" rel="noreferrer">SOURCE CODE <ArrowUpRight size={15} /></a></div>
        </div></article>)}</div>
      <p className="work-footnote">* BUILD STATUS IS HONEST. THE INTERNET HAS ENOUGH FICTION.</p>
    </div></section>

    <section className="about-section section-pad" id="about"><div className="shell about-grid">
      <div data-reveal><p className="eyebrow">02 / THE HUMAN BEHIND THE COMMITS</p><h2>ENGINEERING<br />BRAIN.<br /><span>BUILDER<br />ENERGY.</span></h2></div>
      <div className="about-copy" data-reveal><span className="about-mark">[ J / 2026 ]</span><p className="about-lead">I&apos;m an Electronics and Communication Engineering student with a software problem-solving habit.</p><p>I enjoy building practical applications, exploring AI systems, and figuring out how things work beneath the interface. I care about shipping useful products, learning the engineering behind them, and making the next version better.</p><p>Currently exploring full-stack development, Python, local AI and product engineering. Still learning. Still shipping. Still arguing with semicolons.</p><a className="text-link dark-link" href="https://github.com/JudoJoelSingh" target="_blank" rel="noreferrer">MORE ON GITHUB <ArrowUpRight size={15} /></a></div>
    </div></section>

    <section className="stack-section section-pad" id="stack"><div className="shell">
      <div className="section-heading" data-reveal><div><p className="eyebrow">03 / CURRENT TOOLBOX</p><h2>TOOLS OF<br /><span>THE TRADE.</span></h2></div><p className="section-note">Not a collection of logos. Things I've actually used, tested or built with.</p></div>
      <div className="skills-grid">{skills.map((group,index)=><div className="skill-group" key={group.group} data-reveal><span className="skill-index">0{index+1}</span><h3>{group.group}</h3><div className="skill-list">{group.items.map((item)=><span key={item}>{item}</span>)}</div></div>)}</div>
    </div></section>

    <section className="principle-section"><div className="shell principle-inner" data-reveal><span className="eyebrow">A SMALL PERSONAL POLICY</span><h2>MAKE IT WORK.<br /><span>MAKE IT CLEAR.</span><br />THEN MAKE IT WEIRD.</h2><p>In that order. Obviously.</p></div></section>
    <Terminal />

    <section className="contact-section section-pad" id="contact"><div className="shell">
      <p className="eyebrow">06 / YOUR TURN</p><h2>GOT A GOOD<br /><span>PROBLEM?</span></h2>
      <div className="contact-bottom" data-reveal><p>I&apos;m open to internships, collaborations and interesting engineering problems. If it&apos;s worth building, let&apos;s talk.</p><a className="button button-lime" href="mailto:add-your-email@example.com">START A CONVERSATION <ArrowUpRight size={17} /></a></div>
      <div className="social-row"><a href="https://github.com/JudoJoelSingh" target="_blank" rel="noreferrer"><Github size={17} /> GITHUB</a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={17} /> LINKEDIN</a><a href="mailto:add-your-email@example.com"><Mail size={17} /> EMAIL</a><span>NO SPAM. NO NFT PITCHES. PLEASE.</span></div>
    </div></section>

    <footer className="footer shell"><Link href="#home" className="brand footer-brand">J<span>.</span></Link><span>DESIGNED WITH INTENT. BUILT WITH CODE.</span><a href="#home">BACK TO TOP ↑</a><span>© 2026 JUDO JOEL SINGH</span></footer>
  </main>;
}
