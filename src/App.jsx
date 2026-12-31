import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Check, Github, Linkedin, Mail, Menu, MoveUpRight, X } from 'lucide-react';
import { categories, profile, projects, skills } from './data';

const navItems = [['Home', 'home'], ['Work', 'work'], ['About', 'about'], ['Skills', 'skills'], ['Journey', 'journey'], ['Playground', 'playground'], ['Contact', 'contact']];

function Preloader() {
  const [visible, setVisible] = useState(true);
  useEffect(() => { const t = setTimeout(() => setVisible(false), 650); return () => clearTimeout(t); }, []);
  return <AnimatePresence>{visible && <motion.div className="loader" initial={{ y: 0 }} exit={{ y: '-100%', transition: { duration: .75, ease: [.76, 0, .24, 1] } }}><span className="loader-mark">PJ<span>.</span></span><span className="loader-caption">DESIGNING WITH PURPOSE<br/>DEVELOPING WITH CARE</span><motion.i initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: .48, ease: 'easeInOut' }} /></motion.div>}</AnimatePresence>;
}

function Navigation({ active }) {
  const [open, setOpen] = useState(false);
  return <>
    <header className="site-nav">
      <a className="wordmark" href="#home" aria-label="Pritesh Jethva, home">PJ<span>.</span></a>
      <nav aria-label="Main navigation">{navItems.map(([name, id]) => <a key={id} className={active === id ? 'current' : ''} href={`#${id}`}>{name}</a>)}</nav>
      <a className="nav-contact" href="#contact">LET’S TALK <ArrowUpRight size={14}/></a>
      <button className="nav-menu" onClick={() => setOpen(!open)} aria-label={open ? 'Close navigation' : 'Open navigation'}>{open ? <X/> : <Menu/>}</button>
    </header>
    <AnimatePresence>{open && <motion.div className="mobile-nav" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>{navItems.map(([name, id], i) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}><small>0{i + 1}</small>{name}<ArrowUpRight size={18}/></a>)}<span>SURAT, INDIA · AVAILABLE FOR WORK</span></motion.div>}</AnimatePresence>
  </>;
}

function Reveal({ children, className = '', delay = 0 }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .14 }} transition={{ duration: .7, delay, ease: [.22, 1, .36, 1] }}>{children}</motion.div>;
}

function Hero() {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const onMove = e => { const r = e.currentTarget.getBoundingClientRect(); setPointer({ x: (e.clientX - r.left) / r.width - .5, y: (e.clientY - r.top) / r.height - .5 }); };
  return <section className="hero" id="home" onMouseMove={onMove} style={{ '--pointer-x': `${pointer.x*20}px`, '--pointer-y': `${pointer.y*20}px`, '--pointer-back-x': `${pointer.x*-12}px`, '--pointer-back-y': `${pointer.y*-12}px` }}>
    <div className="hero-topline"><span>PORTFOLIO <b>2025—26</b></span><span>FULL-STACK DEVELOPER · {profile.location.toUpperCase()}</span></div>
    <div className="hero-layout">
      <motion.div className="hero-copy" initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: .11, delayChildren: .75 } } }}>
        <motion.div className="intro-chip" variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }} transition={{ duration: .6 }}><span className="status-pulse"/> OPEN TO FRESHER OPPORTUNITIES</motion.div>
        <motion.p className="hello" variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }} transition={{ duration: .6 }}>Hello, I’m Pritesh <span>✳</span></motion.p>
        <motion.h1 variants={{ hidden: { opacity: 0, y: 32, filter: 'blur(8px)' }, show: { opacity: 1, y: 0, filter: 'blur(0px)' } }} transition={{ duration: .9, ease: [.22, 1, .36, 1] }}>Thoughtful apps.<br/><em>Thoughtfully</em><br/>built<span className="blue-period">.</span></motion.h1>
        <motion.p className="hero-description" variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }} transition={{ duration: .6 }}>I build responsive web products with clean interfaces and reliable backends. I care about the small details that make technology feel easy to use.</motion.p>
        <motion.div className="hero-actions" variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }} transition={{ duration: .6 }}><a className="button button-dark" href="#work">EXPLORE MY WORK <ArrowDownRight size={16}/></a><a className="button button-quiet" href="#contact">GET IN TOUCH <ArrowUpRight size={16}/></a></motion.div>
      </motion.div>
      <motion.div className="hero-art" aria-label="Interactive abstract illustration" initial={{ opacity: 0, scale: .88, rotate: -5 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1.2, delay: .9, ease: [.22, 1, .36, 1] }}>
        <div className="art-top"><span>FIG. 01</span><span>MADE OF MANY MOVING PARTS</span></div>
        <div className="art-grid"/>
        <div className="art-disc" style={{ '--tx': `${pointer.x * 14}px`, '--ty': `${pointer.y * 14}px` }}><div className="disc-ring ring-a"/><div className="disc-ring ring-b"/><div className="disc-center">PJ</div><span className="disc-star">✳</span></div>
        <div className="art-pill pill-one">FRONTEND <span>↗</span></div><div className="art-pill pill-two">BACKEND <span>↗</span></div>
        <div className="art-caption"><span>CURIOUS BY DEFAULT</span><span>01 — 06</span></div>
      </motion.div>
    </div>
    <div className="hero-bottom"><span><i/> SURAT, INDIA · WORKING WORLDWIDE</span><a href="#work">SCROLL TO SEE WHAT I MAKE <span><ArrowDown size={14}/></span></a><span className="hero-sig">JS / REACT / NODE</span></div>
  </section>;
}

function ProjectPreview({ project }) {
  return <div className={`project-preview ${project.theme}`} aria-hidden="true">
    <div className="preview-noise"/><div className="preview-shell">
      <div className="preview-nav"><span className="preview-brand">{project.mark}</span><span>{project.preview}</span><span>•••</span></div>
      <div className="preview-content"><span className="preview-overline">A SMALL LOOK INSIDE</span><strong>{project.detail}</strong>
        {project.theme === 'trade' && <div className="chart"><svg viewBox="0 0 400 130" preserveAspectRatio="none"><path d="M0 105 C35 90 42 102 65 75 S100 86 128 60 S170 78 195 48 S230 66 257 39 S300 58 325 31 S370 45 400 12"/><path className="chart-soft" d="M0 120 C35 105 42 117 65 90 S100 101 128 75 S170 93 195 63 S230 81 257 54 S300 73 325 46 S370 60 400 27"/></svg></div>}
        {project.theme === 'shop' && <div className="shop-swatches"><i/><i/><i/></div>}
        {project.theme === 'jobs' && <div className="job-lines"><i/><i/><i/></div>}
        {project.theme === 'password' && <div className="password-meter"><i/><i/><i/><i/></div>}
        {project.theme === 'home' && <div className="home-controls"><i>⌂</i><i>◉</i><i>☼</i></div>}
      </div>
      <div className="preview-footer"><span>DESIGNED TO FEEL CLEAR</span><span>↗</span></div>
    </div>
    <span className="preview-index">PJ / {project.no}</span>
  </div>;
}

function Projects() {
  const reduce = useReducedMotion();
  return <section className="work section-pad" id="work">
    <Reveal><div className="section-head"><div><span className="eyebrow">01 / SELECTED WORK</span><h2>A little of<br/><em>what I make.</em></h2></div><p>Real projects, practical experiments, and a lot of learning in between. Each one gave me a new problem to solve.</p></div></Reveal>
    <div className="project-list">{projects.map((project, i) => <motion.article key={project.no} className={`project-row ${i % 2 ? 'reverse' : ''}`} initial={reduce?false:{opacity:0,y:55,scale:.97}} whileInView={{opacity:1,y:0,scale:1}} viewport={{once:true,amount:.2}} transition={{duration:.8,delay:i*.08,ease:[.22,1,.36,1]}}>
      <motion.a className="project-visual" href={project.live || '#contact'} target={project.live ? '_blank' : undefined} rel={project.live ? 'noreferrer' : undefined} aria-label={project.live ? `Open ${project.title}` : `Ask about ${project.title}`} whileHover={reduce?{}:{scale:1.025,rotateY:i%2?3:-3,rotateX:2}} transition={{type:'spring',stiffness:180,damping:18}}><ProjectPreview project={project}/><motion.span className="project-visual-arrow" whileHover={reduce?{}:{rotate:45,scale:1.12}}><ArrowUpRight size={20}/></motion.span></motion.a>
      <motion.div className="project-copy" initial={reduce?false:{opacity:0,x:i%2?28:-28}} whileInView={{opacity:1,x:0}} viewport={{once:true,amount:.35}} transition={{duration:.7,delay:i*.08+.12,ease:[.22,1,.36,1]}}><div className="project-top"><span>PROJECT / {project.no}</span><span>{project.year}</span></div><div className="project-category">{project.category}</div><h3>{project.title}</h3><p>{project.description}</p><div className="tech-list">{project.stack.map(tech => <span key={tech}>{tech}</span>)}</div><div className="project-links">{project.live ? <a href={project.live} target="_blank" rel="noreferrer">LIVE PROJECT <ArrowUpRight size={15}/></a> : <a href="#contact">CONCEPT PROJECT <ArrowDownRight size={15}/></a>}{project.repo && <a href={project.repo} target="_blank" rel="noreferrer">SOURCE CODE <Github size={14}/></a>}</div></motion.div>
    </motion.article>)}</div>
    <div className="work-end"><span>MORE IDEAS ARE TAKING SHAPE.</span><a href="#contact">HAVE ONE FOR ME? <ArrowUpRight size={16}/></a></div>
  </section>;
}

function About() {
  return <section className="about section-pad" id="about"><Reveal><div className="section-head about-head"><div><span className="eyebrow">02 / A BIT ABOUT ME</span><h2>Good work<br/>starts with<br/><em>good questions.</em></h2></div><div className="about-text"><p className="about-lead">I’m a fresher full-stack developer who enjoys building projects that feel great to use.</p><p>I focus on clean UI, strong fundamentals, and writing code that’s easy to understand and improve. I like breaking problems down, iterating quickly, and polishing the details.</p><p>Right now I’m deepening my React and TypeScript skills, building Node and REST API projects, and strengthening my foundations in databases and computer science.</p><a className="inline-link" href={profile.resume} target="_blank" rel="noreferrer">VIEW MY RESUME <ArrowUpRight size={15}/></a></div></div></Reveal>
    <div className="stats-row"><div><strong>2<span>+</span></strong><span>YEARS BUILDING</span></div><div><strong>5</strong><span>PROJECTS & EXPLORATIONS</span></div><div><strong>∞</strong><span>ROOM TO LEARN</span></div><div className="stats-note">CONSISTENT EFFORT.<br/>CLEAR COMMUNICATION.<br/>A BIAS FOR SHIPPING.</div></div>
    <div className="focus-strip"><span className="eyebrow">CURRENT FOCUS</span>{['React.js','TypeScript','Node.js','REST APIs','Problem solving'].map(x=><span key={x}>{x}</span>)}</div>
  </section>;
}

function Skills() {
  const [category, setCategory] = useState('All'), [selected, setSelected] = useState(null);
  const reduce = useReducedMotion();
  const visible = category === 'All' ? skills : skills.filter(s => s.category === category);
  return <section className="skills section-pad" id="skills"><Reveal><div className="section-head"><div><span className="eyebrow">03 / TOOLS & PRACTICE</span><h2>My toolkit.<br/><em>Always growing.</em></h2></div><p>Technologies I use to make ideas work in the browser, on the server, and in the details between.</p></div></Reveal>
    <div className="skill-filter" aria-label="Filter skills">{categories.map(c=><button key={c} className={category===c?'active':''} onClick={()=>{setCategory(c);setSelected(null)}}>{c}<sup>{c==='All'?skills.length:skills.filter(s=>s.category===c).length}</sup></button>)}</div>
    <div className="skill-table">{visible.map((skill,i)=><motion.button key={skill.name} className={`skill-item ${selected===skill.name?'expanded':''}`} onClick={()=>setSelected(selected===skill.name?null:skill.name)} initial={reduce?false:{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .5, delay: Math.min(i * .045, .3) }}><span className="skill-count">{String(i+1).padStart(2,'0')}</span><span className="skill-title">{skill.name}</span><span className="skill-group">{skill.category}</span><span className="skill-meter">{skill.level ? <><i style={{'--level':`${skill.level}%`}}/><small>{skill.level}%</small></> : <small aria-label="No proficiency rating provided">—</small>}</span><span className="skill-detail">{selected===skill.name?skill.detail:''}</span><ArrowUpRight className="skill-open" size={17}/></motion.button>)}</div>
    <div className="skills-note">SELF-ESTIMATED SKILL LEVELS · ALWAYS LEARNING</div>
  </section>;
}

function Journey() {
  return <section className="journey section-pad" id="journey"><Reveal><div className="section-head"><div><span className="eyebrow">04 / THE JOURNEY</span><h2>Learning by<br/><em>making.</em></h2></div><p>I’m early in my career, and I’m looking for the right team and opportunity to contribute, learn, and grow through real product work.</p></div></Reveal>
    <div className="journey-list">
      <Reveal><article className="journey-item"><span className="journey-index">01</span><span className="journey-date">2023 — 2027<br/>EXPECTED</span><div><span className="journey-kind">EDUCATION</span><h3>Bachelor of Engineering</h3><p>Gujarat Technological University (GTU) · Four-year degree program</p></div><span className="journey-tag">EXPECTED 2027</span></article></Reveal>
      <Reveal delay={.08}><article className="journey-item"><span className="journey-index">02</span><span className="journey-date">COMPLETED</span><div><span className="journey-kind">FULL-STACK DEVELOPMENT</span><h3>Skywin IT Academy</h3><p>Structured MERN stack training with hands-on practice in Git, REST APIs, JWT authentication, and database design.</p></div><span className="journey-tag">TRAINING</span></article></Reveal>
      <Reveal delay={.16}><article className="journey-item"><span className="journey-index">03</span><span className="journey-date">CURRENTLY</span><div><span className="journey-kind">OPEN TO OPPORTUNITIES</span><h3>Ready for what’s next.</h3><p>Looking for a fresher opportunity where I can contribute to real product work and grow with a thoughtful engineering team.</p></div><a className="journey-tag journey-cta" href="#contact">LET’S CONNECT <ArrowUpRight size={14}/></a></article></Reveal>
    </div>
  </section>;
}

function Playground() {
  const [count, setCount] = useState(0), [hover, setHover] = useState(false);
  return <section className="playground section-pad" id="playground"><div className="playground-card"><div className="playground-top"><span className="eyebrow">A SMALL INTERACTION / 001</span><span>PLAYGROUND</span></div><div className="playground-body"><div><h2>Make room<br/>for <em>play.</em></h2><p>Curiosity is part of the process. Here’s a tiny button with a very simple job: remind us that interaction should feel good.</p><button className="play-button" onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)} onClick={()=>setCount(c=>c+1)}>{hover?'NICE, RIGHT?':'GIVE IT A PRESS'} <ArrowUpRight size={16}/></button></div><button className={`play-orb ${hover?'hovered':''}`} onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)} onClick={()=>setCount(c=>c+1)} aria-label="Tap the interactive orb"><span>{count ? count : '✳'}</span></button></div><div className="playground-bottom"><span>INTERACTIONS: {String(count).padStart(2,'0')}</span><span>BUILT WITH CSS, A LITTLE MOTION & CURIOSITY</span></div></div></section>;
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const update = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = e => { e.preventDefault(); const body = `From: ${form.name} (${form.email})\n\n${form.message}`; window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`; setSent(true); };
  return <section className="contact section-pad" id="contact"><div className="contact-top"><span className="eyebrow">05 / YOUR TURN</span><span>HAVE A GOOD ONE IN MIND?</span></div><div className="contact-heading"><h2>Let’s make<br/>something <em>matter.</em></h2><div><p>Have a project, an opportunity, or a question? Tell me what you’re thinking. I’d love to hear from you.</p><a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight size={17}/></a></div></div>
    <div className="contact-grid"><form className="contact-form" onSubmit={submit}><div className="form-row"><label>YOUR NAME<input name="name" value={form.name} onChange={update} placeholder="How should I address you?" required/></label><label>YOUR EMAIL<input type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com" required/></label></div><label>SUBJECT<input name="subject" value={form.subject} onChange={update} placeholder="Let’s talk about…" required/></label><label>MESSAGE<textarea name="message" value={form.message} onChange={update} rows="3" placeholder="A little about the idea, the role, or just say hello…" required/></label><div className="form-actions"><span>{sent?<><Check size={14}/> Opening your email app…</>:'Your message will open in your email app.'}</span><button type="submit">SEND A NOTE <ArrowUpRight size={16}/></button></div></form>
      <aside className="contact-aside"><span className="aside-label">ELSEWHERE / DIRECTLY</span><a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={15}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={15}/></a><a href={`tel:${profile.phone.replaceAll(' ','')}`}><MoveUpRight size={17}/> {profile.phone} <ArrowUpRight size={15}/></a><a className="resume-link" href={profile.resume} target="_blank" rel="noreferrer">OPEN MY RESUME <ArrowUpRight size={15}/></a><span className="contact-location"><i/> BASED IN {profile.location.toUpperCase()}<br/>HAPPY TO WORK REMOTELY</span></aside>
    </div>
  </section>;
}

function Footer() { return <footer className="footer"><a className="footer-mark" href="#home">PJ<span>.</span></a><div className="footer-middle"><span>MADE WITH CARE IN SURAT, INDIA.</span><a href="#home">BACK TO TOP <ArrowUpRight size={14}/></a></div><div className="footer-bottom"><span>© 2026 PRITESH JETHVA</span><span>BUILT TO KEEP GETTING BETTER.</span></div><span className="footer-spark">✳</span></footer>; }

export default function App() {
  const [active, setActive] = useState('home'), [scroll, setScroll] = useState(0);
  useEffect(() => {
    const onScroll = () => { const y = window.scrollY + window.innerHeight * .35; let current = 'home'; navItems.forEach(([, id]) => { const el = document.getElementById(id); if (el && el.offsetTop <= y) current = id; }); setActive(current); setScroll(window.scrollY); };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll(); return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => { if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; let lenis, rafId; import('lenis').then(({ default: Lenis }) => { lenis = new Lenis({ lerp: .09, smoothWheel: true }); const frame = time => { lenis?.raf(time); rafId = requestAnimationFrame(frame); }; rafId = requestAnimationFrame(frame); }); return () => { cancelAnimationFrame(rafId); lenis?.destroy(); }; }, []);
  const maxScroll = typeof document === 'undefined' ? 1 : document.documentElement.scrollHeight - window.innerHeight;
  return <><Preloader/><Navigation active={active}/><main><Hero/><Projects/><About/><Skills/><Journey/><Playground/><Contact/></main><Footer/><div className="page-progress"><i style={{ transform: `scaleX(${Math.min(scroll / (maxScroll || 1), 1)})` }}/></div></>;
}
