import { RecipeCard } from './RecipeCard';
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { trinkets } from '../layout';
import { Modal } from './Modal';
import { asset } from './asset';

export function Picnic() {
  const [open, setOpen] = useState(null);

  return (
    <div id="about" className="picnic">
      <p className="poke">psst… poke around!</p>

      {trinkets.map((t, i) => {
        const src = asset(t.file);
        const active = t.fact || t.href;
        const Tag = t.href ? motion.a : t.fact ? motion.button : motion.div;
        return (
          <Tag
            key={i}
            href={t.href}
            className={`item ${active ? 'clickable' : ''}`}
            style={{ left: `${t.x}%`, top: `${t.y}%`, width: `${t.w}%` }}
            whileHover={active ? { y: -4 } : undefined}
            onClick={t.fact ? () => setOpen(t) : undefined}
            aria-label={active ? t.text || `About me: ${t.file}` : undefined}
          >
            {src ? <img src={src} alt={t.text || ''} /> : <span className="missing">{t.text || t.file}</span>}
          </Tag>
        );
      })}

<RecipeCard />
      <AnimatePresence>
        {open && <Modal onClose={() => setOpen(null)}><p>{open.fact}</p></Modal>}
      </AnimatePresence>
    </div>
  );
}