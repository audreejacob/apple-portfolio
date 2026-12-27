import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { asset } from './asset';

// Your blurb goes here. To show a screen, add: images: [importedImage]
const pages = [
  { tab: 'Overview', heading: 'Baymax Math Lab', text: ['A math app concept for ages 9–12, designed in Figma.', 'Add your one-line problem and your role here.'] },
  { tab: 'Research', heading: 'Research', text: ['Who is it for, and what did you learn about them?'] },
  { tab: 'Design', heading: 'Design', text: ['Sketches, wireframes and final screens, with the reason for each big choice.'] },
  { tab: 'Reflection', heading: 'What I learned', text: ['What worked, and what you would change next.'] },
];

export function RecipeBinder() {
  const [active, setActive] = useState(0);
  const page = pages[active];
  const binder = asset('recipe-binder');

  return (
    <div className={`binder ${binder ? '' : 'plain'}`}>
      {binder && <img className="binder-art" src={binder} alt="" />}
      <div className="binder-tabs">
        {pages.map((p, i) => (
          <button key={p.tab} className={i === active ? 'on' : ''} aria-pressed={i === active} onClick={() => setActive(i)}>
            <span>{p.tab}</span>
          </button>
        ))}
      </div>
      <div className="binder-page">
        <AnimatePresence mode="wait">
          {/* a new key gives each page a fresh scroll position */}
          <motion.article key={page.tab} tabIndex={0} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
            <h3>{page.heading}</h3>
            {page.text.map((t) => <p key={t}>{t}</p>)}
            {page.images?.map((src) => <img key={src} src={src} alt={`${page.heading} screen`} />)}
          </motion.article>
        </AnimatePresence>
      </div>
    </div>
  );
}
