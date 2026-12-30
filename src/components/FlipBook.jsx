import { useState } from 'react';
import { motion } from 'motion/react';

// One image = one open spread (both pages). Name them 01.png, 02.png ...
const files = import.meta.glob('../assets/book/*.{png,jpg,jpeg,webp}', { eager: true, import: 'default' });
const images = Object.keys(files).sort().map((k) => files[k]);
const spreads = images.length ? images : ['Overview', 'Research', 'Sketches', 'Final screens', 'Reflection'];

// Shows the left or right half of a spread
function Half({ i, side }) {
  return (
    <div className="slice">
      <div className={`spread ${side}`}>
        {images.length ? <img src={spreads[i]} alt={`Baymax case study, spread ${i + 1}`} /> : (
          <div className="paper"><b>Baymax Math Lab</b><b>{spreads[i]}</b></div>
        )}
      </div>
    </div>
  );
}

export function FlipBook() {
  const [at, setAt] = useState(0);
  const [turn, setTurn] = useState(null); // { to, dir }
  const last = spreads.length - 1;

  const go = (dir) => {
    const to = at + dir;
    if (!turn && to >= 0 && to <= last) setTurn({ to, dir });
  };
  const next = turn?.dir === 1;
  const left = turn && !next ? turn.to : at;
  const right = turn && next ? turn.to : at;

  return (
    <div className="flip">
      <div
        className="book"
        tabIndex={0}
        aria-label="Baymax case study book. Use arrow keys to turn pages."
        onKeyDown={(e) => (e.key === 'ArrowRight' ? go(1) : e.key === 'ArrowLeft' ? go(-1) : null)}
        onClick={(e) => {
          const box = e.currentTarget.getBoundingClientRect();
          go(e.clientX > box.left + box.width / 2 ? 1 : -1);
        }}
      >
        <div className="leaf l"><Half i={left} side="left" /></div>
        <div className="leaf r"><Half i={right} side="right" /></div>
        {turn && (
          <motion.div
            key={`${at}-${turn.to}`}
            className={`leaf flap ${next ? 'r' : 'l'}`}
            initial={{ rotateY: 0 }}
            animate={{ rotateY: next ? -180 : 180 }}
            transition={{ duration: 0.85, ease: [0.42, 0.05, 0.25, 1] }}
            onAnimationComplete={() => { setAt(turn.to); setTurn(null); }}
          >
            <div className="face"><Half i={at} side={next ? 'right' : 'left'} /></div>
            <div className="face back"><Half i={turn.to} side={next ? 'left' : 'right'} /></div>
          </motion.div>
        )}
      </div>
{(at === 2 || at === 3) && (
  <a className="btn-lime" href="https://qwic-hackher.vercel.app/" target="_blank" rel="noreferrer">
    visit the HackHer site
  </a>
)}

      <div className="flip-controls">
        <button onClick={() => go(-1)} disabled={at === 0} aria-label="Previous page">‹</button>
        <span>{at + 1} / {spreads.length}</span>
        <button onClick={() => go(1)} disabled={at === last} aria-label="Next page">›</button>
      </div>
    </div>
  );
}
