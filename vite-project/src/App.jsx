import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, animate, useInView } from 'framer-motion';

// ─── DATA ─────────────────────────────────────────────────────────────────────
const DATA = {
  name: "HEMALEKHA RAMESH",
  role: "FULL STACK DEVELOPER",
  bio: "// Building efficient and scalable systems.",
  photo: "/photo.jpeg",
  resume: "/resume.pdf",
  devSkills: ["React", "Node.js", "Express", "MongoDB", "Python", "REST APIs", "Spring & Springboot"],
  devopsSkills: ["Docker", "Kubernetes", "Jenkins", "Git", "Github", "CI/CD", "AWS"],
  projects: [
    {
      name: "E-COMMERCE PLATFORM",
      desc: "Full-stack e-commerce application with user authentication, product management, cart, and secure payment integration.",
      tech: "React · Node.js · Express · MongoDB · Docker · Kubernetes · Jenkins",
      github: "https://github.com/hemalekha28/e-commerce"
    },
    {
      name: "FOOD COURT MANAGEMENT SYSTEM",
      desc: "Real-time food ordering and management system with Real-time table reservation, order tracking, and notifications.",
      tech: "React · Node.js · Express · MongoDB ",
      github: "https://github.com/hemalekha28/foodcourt-kec"
    },
    {
      name: "TASK MANAGER",
      desc: "Task management application with CRUD operations, user authentication.",
      tech: "React · Node.js · Express · MongoDB",
      github: "https://github.com/hemalekha28/task_flow"
    },
    {
      name: "GOOGLE DRIVE CLONE",
      desc: "Functionally mimics the Google Drive cloud storage web application with file upload, download, create folder and secure authentication features.",
      tech: "React · Node.js · Express · MongoDB",
      github: "https://github.com/hemalekha28/google-drive-backend"
    }
  ],
  certifications: [
    { name: "MONGO DB CERIFIED ASSOCIATE DEVELOPER", issuer: "MongoDB", year: "2025", color: "#FF9900" },
    { name: "ORACLE JAVA SE17 DEVELOPER", issuer: "Oracle", year: "2025", color: "#0866FF" },
    { name: "ORACLE APEX CLOUD DEVELOPER", issuer: "Oracle", year: "2025", color: "#0866FF" },
  ],
  achievements: [
    { icon: "🏆", label: "GATE QUALIFIED", sub: "CS & IT 2026", color: "#ff4c00" },
    { icon: "🧠", label: "400+ DSA SOLVED", sub: "LeetCode + GFG", color: "#00ff88" },
    { icon: "🐳", label: "DEVOPS", sub: "Docker · K8s · Jenkins", color: "#00d4ff" },
  ],
  dsa: {
    total: 415,
    leetcode: { count: 315, url: "https://leetcode.com/u/HEMA_LEKHA/" },
    gfg: { count: 100, url: "https://www.geeksforgeeks.org/profile/hemalekhao5ur" },
    topics: ["Arrays", "DP", "Trees", "Graphs", "Recursion", "Sorting"],
  },
  learning: "SYSTEM DESIGN + CLOUD ARCHITECTURE",
  github: "https://github.com/hemalekha28",
  linkedin: "https://www.linkedin.com/in/hema-lekha-97b1a6291/",
  email: "hemalekharamesh28@gmail.com",
  available: true,
  stats: { repos: 27, commits: 128, stars: 2 },
};

// ─── SVG ICONS ────────────────────────────────────────────────────────────────
const IcGithub = ({ s = 16 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" /></svg>;
const IcLinkedin = ({ s = 16 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>;
const IcMail = ({ s = 16 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>;
const IcDownload = ({ s = 16 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>;
const IcExternal = ({ s = 14 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>;

// ─── CUSTOM CURSOR ────────────────────────────────────────────────────────────
const CustomCursor = () => {
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsTouchDevice(true);
      return;
    }

    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    
    // Trail dots creation
    const trailCount = 5;
    const trails = [];
    for(let i = 0; i < trailCount; i++) {
      const d = document.createElement('div');
      d.className = 'trail-dot';
      document.body.appendChild(d);
      trails.push({ el: d, x: 0, y: 0 });
    }

    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;
    let isScrolling = false;
    let scrollTimeout;

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if(dot) dot.style.transform = `translate(calc(${mouseX}px - 50%), calc(${mouseY}px - 50%))`;
    };

    const handleScroll = () => {
      if(!isScrolling) {
        isScrolling = true;
        document.body.classList.add('cursor-scrolling');
      }
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        isScrolling = false;
        document.body.classList.remove('cursor-scrolling');
      }, 150);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);

    // Hover listeners
    const addHoverListeners = () => {
      document.querySelectorAll('a, button, .btn-agency, .btn-black').forEach(el => {
        el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
        el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
      });
      document.querySelectorAll('.project-card, .cert-tile').forEach(el => {
        el.addEventListener('mouseenter', () => document.body.classList.add('cursor-project'));
        el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-project'));
      });
      document.querySelectorAll('#availability-card').forEach(el => {
        el.addEventListener('mouseenter', () => document.body.classList.add('cursor-avail'));
        el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-avail'));
      });
    };

    addHoverListeners();

    // Intersection Observer for cursor colors based on section
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting) {
          document.body.classList.remove('cs-skills', 'cs-dsa', 'cs-certs', 'cs-achieve');
          if(entry.target.dataset.cursorClass) {
            document.body.classList.add(entry.target.dataset.cursorClass);
          }
        }
      });
    }, { threshold: 0.5 });

    document.querySelectorAll('[data-cursor-class]').forEach(el => observer.observe(el));

    let animationFrame;
    const render = () => {
      // Lerp ring
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      
      if(ring && !isScrolling) {
        ring.style.transform = `translate(calc(${ringX}px - 50%), calc(${ringY}px - 50%))`;
      } else if (ring && isScrolling) {
        ring.style.transform = `translate(calc(${ringX}px - 50%), calc(${ringY}px - 50%)) scaleY(0.6)`;
      }

      // Update trails
      let prevX = mouseX;
      let prevY = mouseY;
      trails.forEach((trail, i) => {
        trail.x += (prevX - trail.x) * 0.3;
        trail.y += (prevY - trail.y) * 0.3;
        trail.el.style.transform = `translate(calc(${trail.x}px - 50%), calc(${trail.y}px - 50%)) scale(${1 - i*0.15})`;
        trail.el.style.opacity = 0.6 - (i * 0.12);
        prevX = trail.x;
        prevY = trail.y;
      });

      animationFrame = requestAnimationFrame(render);
    };
    render();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrame);
      trails.forEach(t => t.el.remove());
      observer.disconnect();
    };
  }, []);

  if (isTouchDevice) {
    document.documentElement.style.cursor = 'auto';
    const allAsterisk = document.querySelectorAll('*');
    allAsterisk.forEach(el => el.style.setProperty('cursor', 'auto', 'important'));
  }

  return null;
};

// ─── COUNT-UP ─────────────────────────────────────────────────────────────────
const CountUp = ({ to, suffix = "", delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, to, {
        duration: 1.5,
        ease: "easeOut",
        delay: delay,
        onUpdate(val) {
          if (ref.current) {
            ref.current.textContent = Math.floor(val) + suffix;
          }
        }
      });
      return () => controls.stop();
    }
  }, [to, suffix, isInView, delay]);

  return <span ref={ref}>0{suffix}</span>;
};

// ─── CARD (with sidebar accent) ───────────────────────────────────────────────
const Card = ({ children, className = "", delay = 0, id = "", style = {}, cursorClass = "" }) => (
  <motion.div
    id={id}
    data-cursor-class={cursorClass}
    initial={{ x: -40, opacity: 0 }}
    whileInView={{ x: 0, opacity: 1 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.5, delay, ease: [0.215, 0.61, 0.355, 1] }}
    style={style}
    className={`sidebar-card p-6 md:p-8 flex flex-col justify-between ${className}`}
  >
    {children}
  </motion.div>
);

// ─── SECTION LABEL ────────────────────────────────────────────────────────────
const SectionLabel = ({ n, label }) => (
  <motion.div 
    initial={{ x: -20, opacity: 0 }}
    whileInView={{ x: 0, opacity: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4, delay: 0.2 }}
    className="sec-label relative"
  >
    // {n} — {label}
    <motion.span 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 0.15 }}
      viewport={{ once: true }}
      className="absolute -top-10 -left-4 text-8xl font-black text-[#ff4c00] -z-10 pointer-events-none"
    >
      <CountUp to={Number(n)} />
    </motion.span>
  </motion.div>
);

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  
  const [downloadText, setDownloadText] = useState("RESUME");
  
  const handleDownload = (e) => {
    setDownloadText("DOWNLOADING...");
    setTimeout(() => setDownloadText("RESUME"), 1000);
  };

  const nameLetters = DATA.name.split('');

  return (
    <div className="min-h-screen bg-[#141414] pb-20 overflow-hidden font-inter text-white">
      <CustomCursor />
      
      {/* Top Scroll Progress Bar - updating element created in index.html via Framer Motion isn't ideal, so we render it here */}
      <motion.div 
        style={{ scaleX, transformOrigin: 'left' }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-[#ff4c00] z-[10000] pointer-events-none"
      />

      {/* ══ HERO (Delay: orchestrating) ═══════════════════════════════════════ */}
      <div className="pt-24 pb-12 px-6">
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-8 justify-between">

            {/* Left: index + name */}
            <div className="flex items-start gap-6">
              <motion.div 
                initial={{ x: -30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                style={{ textAlign: 'center', paddingTop: 4 }}
              >
                <div style={{ fontSize: 48, fontWeight: 900, color: 'rgba(255,76,0,0.15)', fontFamily: "'Space Grotesk',sans-serif", lineHeight: 1 }}>01</div>
                <div style={{ fontSize: 9, letterSpacing: '0.3em', color: '#444', writingMode: 'vertical-rl', transform: 'rotate(180deg)', marginTop: 6, textTransform: 'uppercase' }}>PORTFOLIO</div>
              </motion.div>
              
              <div>
                <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 900, fontSize: 'clamp(2.4rem,6vw,4.5rem)', color: '#fff', lineHeight: 1.05, letterSpacing: '-0.02em', margin: 0, textTransform: 'uppercase', display: 'flex', flexWrap: 'wrap' }}>
                  {nameLetters.map((char, i) => (
                    <motion.span
                      key={i}
                      initial={{ y: 60, opacity: 0, rotateZ: -5 }}
                      animate={{ y: 0, opacity: 1, rotateZ: 0 }}
                      transition={{ duration: 0.5, delay: 0.2 + (i * 0.04), ease: [0.215, 0.61, 0.355, 1.0] }}
                      style={{ display: 'inline-block', whiteSpace: char === ' ' ? 'pre' : 'normal' }}
                    >
                      {char}
                    </motion.span>
                  ))}
                </h1>
                
                <motion.p 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.4 }}
                  style={{ fontFamily: "'Space Grotesk',sans-serif", color: '#ff4c00', fontSize: 13, letterSpacing: '0.25em', marginTop: 8, fontWeight: 700, textTransform: 'uppercase' }}
                >
                  {DATA.role}
                </motion.p>
                
                <div className="orange-rule" style={{ margin: '14px 0', maxWidth: '320px' }} />
                
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7, duration: 0.5 }}
                  style={{ color: '#888', fontSize: 13, fontFamily: "'Inter',sans-serif", margin: 0 }}
                >
                  {DATA.bio.split(' ').map((word, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.7 + (i * 0.08) }}
                    >
                      {word}{' '}
                    </motion.span>
                  ))}
                </motion.p>
                
                <motion.div 
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.8 }}
                  className="flex flex-wrap gap-3 mt-5"
                >
                  <a href={DATA.resume} onClick={handleDownload} download className="btn-agency">
                    <span><IcDownload /> {downloadText} <span className="bounce-arrow">↓</span></span>
                  </a>
                  <a href={DATA.github} target="_blank" rel="noreferrer" className="btn-black">
                    <IcGithub /> GITHUB →
                  </a>
                  <button className="btn-black" onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
                    CONTACT →
                  </button>
                </motion.div>
              </div>
            </div>

            {/* Right: Photo */}
            <motion.div
              initial={{ x: 40, scale: 0.8, opacity: 0 }}
              animate={{ x: 0, scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
              className="relative shrink-0 group"
              style={{ width: 200, height: 200 }}
            >
              <div className="absolute inset-0 border-2 border-[#ff4c00] transition-transform duration-500 group-hover:rotate-6 group-hover:scale-105" style={{ zIndex: 0 }} />
              <img 
                src={DATA.photo} 
                alt="Profile" 
                style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'relative', zIndex: 1, filter: 'grayscale(20%)' }}
                className="transition-all duration-300 group-hover:filter-none group-hover:scale-[1.03]"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentElement.innerHTML += `<div style="width:100%;height:100%;background:#ff4c00;display:flex;align-items:center;justify-content:center;font-size:40px;font-weight:900;font-family:'Space Grotesk',sans-serif;color:#141414;position:relative;z-index:1;">${DATA.name.charAt(0)}</div>`;
                }}
              />
            </motion.div>

          </div>
        </div>
      </div>

      {/* ══ GRID ═════════════════════════════════════════════════════════════ */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '24px' }} className="grid grid-cols-1 md:grid-cols-3 gap-4">

        {/* ── Skills (col-span-2) ── */}
        <Card className="md:col-span-2" delay={0.1} cursorClass="cs-skills">
          <SectionLabel n="02" label="SKILLS" />
          <div className="mb-6">
            <p style={{ color: '#666', fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', marginBottom: 8, fontFamily: "'Space Grotesk',sans-serif" }}>DEVELOPMENT</p>
            <div className="flex flex-wrap gap-2">
              {DATA.devSkills.map(s => <span key={s} className="pill-dev">{s}</span>)}
            </div>
          </div>
          <div>
            <p style={{ color: '#666', fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', marginBottom: 8, fontFamily: "'Space Grotesk',sans-serif" }}>DEVOPS & TOOLS</p>
            <div className="flex flex-wrap gap-2">
              {DATA.devopsSkills.map(s => <span key={s} className="pill-ops">{s}</span>)}
            </div>
          </div>
        </Card>

        {/* ── DSA Stats ── */}
        <Card delay={0.18} cursorClass="cs-dsa">
          <SectionLabel n="03" label="DSA SOLVED" />
          <div className="text-center my-4">
            <h2 style={{ fontSize: 'clamp(3rem, 5vw, 4.5rem)', fontWeight: 900, color: '#ff4c00', lineHeight: 1, fontFamily: "'Space Grotesk',sans-serif", margin: 0 }}>
              <CountUp to={DATA.dsa.total} suffix="+" delay={0.2} />
            </h2>
          </div>
          <div className="flex gap-2 text-xs">
            <a href={DATA.dsa.leetcode.url} target="_blank" rel="noreferrer" className="stat-box cursor-none hover:bg-[#212121]">
              <span style={{ color: '#888' }}>LeetCode</span><br/>
              <strong style={{ color: '#fff', fontSize: 16 }}><CountUp to={DATA.dsa.leetcode.count} delay={0.3} /></strong>
            </a>
            <a href={DATA.dsa.gfg.url} target="_blank" rel="noreferrer" className="stat-box cursor-none hover:bg-[#212121]">
              <span style={{ color: '#888' }}>GFG</span><br/>
              <strong style={{ color: '#fff', fontSize: 16 }}><CountUp to={DATA.dsa.gfg.count} delay={0.4} /></strong>
            </a>
          </div>
        </Card>

        {/* ── Projects (col-span-3) ── */}
        <Card className="md:col-span-3" delay={0.26}>
          <SectionLabel n="04" label="PROJECTS" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
            {DATA.projects.map((p, i) => (
              <div key={i} className="project-card" onClick={() => window.open(p.github, '_blank')}>
                <p className="proj-num">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <p style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, color: '#fff', fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.04em', margin: '4px 0' }}>{p.name}</p>
                <p style={{ color: '#888', fontSize: 12, lineHeight: 1.6, fontFamily: "'Inter',sans-serif" }}>{p.desc}</p>
                <p style={{ color: '#555', fontSize: 10, fontWeight: 700, fontFamily: "'Space Grotesk',sans-serif", marginTop: 'auto', paddingTop: 10 }}>{p.tech}</p>
                <button className="btn-agency mt-2" style={{ alignSelf: 'flex-start' }} onClick={(e) => { e.stopPropagation(); window.open(p.github, '_blank'); }}>
                  <span>VIEW CODE →</span>
                </button>
              </div>
            ))}
          </div>
        </Card>

        {/* ── Achievements ── */}
        <Card delay={0.34} cursorClass="cs-achieve">
          <SectionLabel n="05" label="ACHIEVEMENTS" />
          <div className="flex flex-col gap-3">
            {DATA.achievements.map((a, i) => (
              <div key={i} style={{ borderLeft: `3px solid ${a.color}`, paddingLeft: 12, background: '#181818', padding: '12px 12px 12px 16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 16 }}>{a.icon}</span>
                  <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 13, color: '#fff', letterSpacing: '0.05em' }}>{a.label}</span>
                </div>
                <p style={{ color: '#777', fontSize: 11, margin: '4px 0 0 28px', fontFamily: "'Inter',sans-serif" }}>{a.sub}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* ── Certifications (col-span-2) ── */}
        <Card className="md:col-span-2" delay={0.42} cursorClass="cs-certs">
          <SectionLabel n="06" label="CERTIFICATIONS" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {DATA.certifications.map((c, i) => (
              <div key={i} className="cert-tile" style={{ borderLeft: `2px solid ${c.color}` }}>
                <p style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 12, fontWeight: 700, color: '#fff', margin: 0, lineHeight: 1.4 }}>{c.name}</p>
                <div className="flex justify-between items-center mt-3">
                  <span style={{ color: '#888', fontSize: 11 }}>{c.issuer}</span>
                  <span style={{ color: c.color, fontSize: 10, fontWeight: 700, fontFamily: "'Space Grotesk',sans-serif" }}>{c.year}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* ── GitHub Stats ── */}
        <Card delay={0.5}>
          <SectionLabel n="07" label="GITHUB" />
          <div className="flex gap-2 mb-5">
            {[
              { label: 'REPOS', val: DATA.stats.repos, color: '#ff4c00' },
              { label: 'COMMITS', val: DATA.stats.commits, color: '#ff4c00' },
              { label: 'STARS', val: DATA.stats.stars, color: '#ff4c00' },
            ].map(({ label, val, color }, i) => (
              <div key={label} className="stat-box">
                <p style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 900, fontSize: '1.8rem', color }}><CountUp to={val} delay={i * 0.15} /></p>
                <p style={{ color: '#666', fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', marginTop: 4 }}>{label}</p>
              </div>
            ))}
          </div>
          <a href={DATA.github} target="_blank" rel="noreferrer" className="btn-agency w-full justify-center"><span>VIEW GITHUB →</span></a>
        </Card>

        {/* ── Learning ── */}
        <Card delay={0.58}>
          <SectionLabel n="08" label="CURRENTLY LEARNING" />
          <div style={{ padding: '20px', background: '#141414', border: '1px solid #2a2a2a', height: '100%', display: 'flex', alignItems: 'center' }}>
            <p style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 18, fontWeight: 700, color: '#fff', lineHeight: 1.4, margin: 0 }}>
              {DATA.learning} <span className="cursor-blink"></span>
            </p>
          </div>
        </Card>

        {/* ── Availability & Contact (col-span-1 each, or split) ── */}
        <div className="md:col-span-1 flex flex-col gap-4">
          
          <motion.div 
            id="availability-card"
            className="p-6 relative overflow-hidden"
            initial={{ clipPath: 'inset(100% 0 0 0)' }}
            whileInView={{ clipPath: 'inset(0% 0 0 0)' }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', background: '#ff4c00', border: '1px solid #ff4c00' }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.3 }}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="pulse-dot" style={{ width: 8, height: 8, background: '#141414', borderRadius: '50%' }} />
                <span style={{ color: '#141414', fontSize: 11, fontWeight: 700, letterSpacing: '0.15em', fontFamily: "'Space Grotesk',sans-serif" }}>STATUS</span>
              </div>
              <p style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 900, fontSize: 24, color: '#141414', lineHeight: 1.1, margin: 0 }}>
                OPEN TO OPPORTUNITIES
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                {['FULL-TIME', 'REMOTE', 'ON-SITE'].map(s => (
                  <span key={s} style={{ border: '1px solid #141414', color: '#141414', padding: '3px 10px', fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: "'Space Grotesk',sans-serif" }}>{s}</span>
                ))}
              </div>
            </motion.div>
          </motion.div>

        </div>

        <Card id="contact" delay={0.66} className="md:col-span-2">
          <SectionLabel n="09" label="CONTACT" />
          <div>
            {[
              { icon: <IcGithub />, label: 'GITHUB', href: DATA.github, extra: { target: '_blank' } },
              { icon: <IcLinkedin />, label: 'LINKEDIN', href: DATA.linkedin, extra: { target: '_blank' } },
              { icon: <IcMail />, label: 'EMAIL', href: `mailto:${DATA.email}`, extra: {} },
              { icon: <IcDownload />, label: 'RESUME', href: DATA.resume, extra: { download: true } },
            ].map(({ icon, label, href, extra }) => (
              <a key={label} href={href} {...extra} rel="noreferrer" className="contact-row">
                <span style={{ color: '#ff4c00' }}>{icon}</span>
                <span style={{ fontWeight: 600, letterSpacing: '0.05em' }}>{label}</span>
                <span style={{ marginLeft: 'auto', opacity: 0.3 }}><IcExternal /></span>
              </a>
            ))}
          </div>
        </Card>

      </div>
      
      {/* Footer */}
      <div style={{ textAlign: 'center', padding: '40px 20px', color: '#555', fontSize: 11, fontFamily: "'Space Grotesk',sans-serif", letterSpacing: '0.1em', textTransform: 'uppercase' }}>
        © {new Date().getFullYear()} {DATA.name}. Built with React & Framer Motion.
      </div>

    </div>
  );
}
