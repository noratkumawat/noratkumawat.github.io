import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/profile';

const SPEED = 14; // ms per character
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Every command returns lines of { k?: label, v: text }. Existing commands are unchanged.
const COMMANDS = {
  help: () => [
    { k: 'about', v: 'who I am' },
    { k: 'focus', v: 'what I am learning' },
    { k: 'projects', v: 'what I am building' },
    { k: 'contact', v: 'where to find me' },
    { k: 'clear', v: 'reset the screen' },
  ],
  about: () => [
    { k: 'name', v: profile.name },
    { k: 'status', v: `${profile.year}, ${profile.role}` },
    { v: profile.intro },
  ],
  focus: () => profile.focus.map((f) => ({ k: f.title, v: f.note })),
  projects: () => [{ k: 'status', v: profile.comingSoon.label.toLowerCase() }, { v: profile.comingSoon.description }],
  contact: () => Object.entries(profile.links).map(([k, v]) => ({ k, v })),
};
const NAMES = Object.keys(COMMANDS).concat('clear');

function Typed({ text, delay, instant, onTick }) {
  const [n, setN] = useState(instant ? text.length : 0);
  useEffect(() => {
    if (instant) return undefined;
    let i = 0, iv;
    const t = setTimeout(() => {
      iv = setInterval(() => {
        i += 1;
        setN(i);
        onTick?.();
        if (i >= text.length) clearInterval(iv);
      }, SPEED);
    }, delay);
    return () => { clearTimeout(t); clearInterval(iv); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const typing = n < text.length;
  return <>{text.slice(0, n)}{typing && <span className="cursor" aria-hidden="true" />}</>;
}

export default function Terminal() {
  const id = useRef(0);
  const busyUntil = useRef(0);
  const history = useRef([]);
  const hIdx = useRef(0);
  const body = useRef(null);
  const input = useRef(null);
  const [value, setValue] = useState('');
  const [lines, setLines] = useState(() => [{ id: 0, kind: 'out', v: 'Type "help" or tap a command below.', delay: 0 }]);

  const scroll = () => { if (body.current) body.current.scrollTop = body.current.scrollHeight; };
  useEffect(scroll, [lines]);

  const exec = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    history.current.push(cmd);
    hIdx.current = history.current.length;
    if (cmd === 'clear') { busyUntil.current = 0; return setLines([]); }
    const out = COMMANDS[cmd]?.() ?? [{ v: `Unknown command "${cmd}". Try "help".` }];
    let d = Math.max(0, busyUntil.current - Date.now());
    const typed = out.map((l) => {
      const item = { ...l, id: ++id.current, kind: 'out', delay: d };
      d += l.v.length * SPEED + 140;
      return item;
    });
    busyUntil.current = Date.now() + d;
    setLines((prev) => [...prev, { id: ++id.current, kind: 'in', v: cmd }, ...typed]);
  };

  const submit = (e) => { e.preventDefault(); exec(value); setValue(''); };
  const onKey = (e) => {
    if (e.key === 'ArrowUp' && history.current.length) {
      e.preventDefault();
      hIdx.current = Math.max(0, hIdx.current - 1);
      setValue(history.current[hIdx.current]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      hIdx.current = Math.min(history.current.length, hIdx.current + 1);
      setValue(history.current[hIdx.current] ?? '');
    } else if (e.key === 'Tab' && value) {
      const m = NAMES.find((n) => n.startsWith(value.toLowerCase()));
      if (m) { e.preventDefault(); setValue(m); }
    }
  };

  const instant = reducedMotion();
  return (
    <div className="terminal glass" onClick={() => input.current?.focus()}>
      <div className="terminal-bar">
        <span className="dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="title">~/portfolio</span>
        <span className="status" aria-hidden="true">online</span>
      </div>
      <div className="terminal-body" ref={body} role="log" aria-live="polite">
        {lines.map((l) =>
          l.kind === 'in' ? (
            <p key={l.id} className="in"><span className="prompt">&gt;</span> {l.v}</p>
          ) : (
            <p key={l.id} className="out">
              {l.k && <span className="k">{l.k}</span>}
              <span className="v"><Typed text={l.v} delay={l.delay} instant={instant} onTick={scroll} /></span>
            </p>
          )
        )}
      </div>
      <div className="chips">
        {NAMES.map((n) => (
          <button key={n} type="button" onClick={() => exec(n)}>{n}</button>
        ))}
      </div>
      <form onSubmit={submit} className="terminal-input">
        <span className="prompt" aria-hidden="true">&gt;</span>
        <input
          ref={input}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKey}
          aria-label="Terminal command"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck="false"
          enterKeyHint="send"
          placeholder="type a command"
        />
      </form>
    </div>
  );
}
