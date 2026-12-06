import { useEffect, useRef, useState } from 'react';
import { createScene } from './scene/createScene';
import Terminal from './components/Terminal';
import { profile } from './data/profile';

const svg = { width: 44, height: 44, viewBox: '0 0 44 44', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
// One abstract glyph per focus area, in the same order as profile.focus.
const ICONS = [
  <svg {...svg}><circle cx="9" cy="12" r="3" /><circle cx="9" cy="32" r="3" /><circle cx="22" cy="22" r="4" /><circle cx="35" cy="22" r="3" /><path d="M12 13l7 6M12 31l7-6M26 22h6" /></svg>,
  <svg {...svg}><ellipse cx="22" cy="10" rx="13" ry="4.5" /><path d="M9 10v10c0 2.5 5.8 4.5 13 4.5s13-2 13-4.5V10M9 20v10c0 2.5 5.8 4.5 13 4.5s13-2 13-4.5V20" /></svg>,
  <svg {...svg}><path d="M15 12L5 22l10 10M29 12l10 10-10 10M25 8l-6 28" /></svg>,
  <svg {...svg}><path d="M22 5l15 5v11c0 9-6.5 15-15 18C13.5 36 7 30 7 21V10z" /><path d="M16 22l4.500 4.500L29 17" /></svg>,
];
const NAV = ['focus', 'projects', 'terminal', 'contact'];
const COPY = {
  focus: 'Where my learning time is going right now.',
  projects: 'Work in progress, shared here when it is ready.',
  terminal: 'A quick way to explore, or just click a command.',
  contact: 'Links are placeholders until they are filled in.',
};

// Pointer tilt + glare: CSS variables only, so React never re-renders on move.
function tiltMove(e) {
  if (e.pointerType === 'touch') return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  el.style.setProperty('--ry', `${(x - 0.5) * 10}deg`);
  el.style.setProperty('--rx', `${-(y - 0.5) * 10}deg`);
  el.style.setProperty('--mx', `${x * 100}%`);
  el.style.setProperty('--my', `${y * 100}%`);
}
function tiltReset(e) {
  e.currentTarget.style.setProperty('--ry', '0deg');
  e.currentTarget.style.setProperty('--rx', '0deg');
}

export default function App() {
  const canvas = useRef(null);
  const scene = useRef(null);
  const bar = useRef(null);
  const [current, setCurrent] = useState('');

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    try {
      scene.current = createScene(canvas.current, { reduced });
    } catch {
      canvas.current.hidden = true;
      document.documentElement.classList.add('no-webgl'); // CSS fallback background
    }
    return () => scene.current?.dispose();
  }, []);

  // Scroll progress, section reveals, active nav link.
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${h > 0 ? window.scrollY / h : 0})`;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const reveal = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); reveal.unobserve(e.target); } }),
      { threshold: 0.12 }
    );
    document.querySelectorAll('.reveal').forEach((n) => reveal.observe(n));
    const spy = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) setCurrent(e.target.id); }),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    NAV.forEach((id) => spy.observe(document.getElementById(id)));
    return () => { window.removeEventListener('scroll', onScroll); reveal.disconnect(); spy.disconnect(); };
  }, []);

  const section = (id, title, children) => (
    <section id={id}>
      <header className="sec-head reveal">
        <h2>{title}</h2>
        <p>{COPY[id]}</p>
      </header>
      {children}
    </section>
  );

  return (
    <>
      <canvas ref={canvas} className="stage" aria-hidden="true" />
      <div className="fallback-glow" aria-hidden="true" />
      <header className="nav">
        <a href="#top" className="mark">{profile.name}</a>
        <nav aria-label="Primary">
          {NAV.map((id) => (
            <a key={id} href={`#${id}`} aria-current={current === id ? 'true' : undefined}>{id}</a>
          ))}
        </nav>
        <span className="progress" ref={bar} aria-hidden="true" />
      </header>

      <main id="top">
        <section className="hero">
          <p className="meta">{profile.year}, {profile.role}</p>
          <h1>{profile.name}</h1>
          <p className="lead">{profile.intro}</p>
          <div className="actions">
            <a className="btn solid" href="#projects">See projects</a>
            <a className="btn" href="#terminal">Open terminal</a>
          </div>
        </section>

        {section('focus', 'Focus',
          <div className="grid four">
            {profile.focus.map((f, i) => (
              <article
                key={f.title}
                className="glass tile reveal"
                tabIndex={0}
                style={{ '--d': `${i * 70}ms` }}
                onPointerMove={tiltMove}
                onPointerEnter={() => scene.current?.setFocus(i)}
                onPointerLeave={(e) => { tiltReset(e); scene.current?.setFocus(-1); }}
                onFocus={() => scene.current?.setFocus(i)}
                onBlur={() => scene.current?.setFocus(-1)}
              >
                <span className="icon">{ICONS[i]}</span>
                <h3>{f.title}</h3>
                <p>{f.note}</p>
              </article>
            ))}
          </div>
        )}

        {section('projects', 'Projects',
          <article
            className="glass card soon reveal"
            onPointerMove={tiltMove}
            onPointerEnter={() => scene.current?.setActive(1)}
            onPointerLeave={(e) => { tiltReset(e); scene.current?.setActive(-1); }}
          >
            <p className="soon-label"><span className="dot" aria-hidden="true" />{profile.comingSoon.label}</p>
            <h3>{profile.comingSoon.title}</h3>
            <p className="soon-desc">{profile.comingSoon.description}</p>
            <ul aria-label="Focus areas">{profile.comingSoon.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          </article>
        )}

        {section('terminal', 'Terminal', <div className="reveal"><Terminal /></div>)}

        {section('contact', 'Contact',
          <div className="actions reveal">
            <a className="btn solid" href={profile.links.github}>GitHub</a>
            <a className="btn" href={profile.links.linkedin}>LinkedIn</a>
            <a className="btn" href={profile.links.email}>Email</a>
          </div>
        )}
      </main>
      <footer className="foot">Built with React, Vite and Three.js.</footer>
    </>
  );
}
