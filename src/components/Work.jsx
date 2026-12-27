import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { projects } from '../content';
import { Modal } from './Modal';
import { FlipBook } from './FlipBook';

const showPolaroids = false; // change to true to bring them back
import { asset } from './asset';

const files = import.meta.glob('../assets/work/*/*.{png,jpg,jpeg,webp,gif,mp4,PNG,JPG}', { eager: true, import: 'default' });
const imagesFor = (id) => Object.keys(files).filter((p) => p.includes(`/work/${id}/`)).sort().map((p) => files[p]);
const Media = ({ src, alt, controls }) =>
  /\.mp4/i.test(src) ? <video src={src} controls={controls} muted={!controls} /> : <img src={src} alt={alt} />;

export function Work() {
  const [open, setOpen] = useState(null);
  const frame = asset('polaroid-blank');
  const sticker = asset('plu-work');

  return (
    <div id="work" className="work">
      {['left', 'right'].map((side) => asset('star') && <img key={side} className={`deco ${side}`} src={asset('star')} alt="" />)}
      <motion.h2 className="plu-title" whileHover={{ rotate: 8 }}>
        {sticker ? <img src={sticker} alt="My work" /> : <span><small>#4011</small>my work</span>}
      </motion.h2>
      <FlipBook />
      {showPolaroids && (
      <div className="polaroids">
        {projects.map((p, i) => {
          const cover = imagesFor(p.id)[0];
          return (
            <motion.button key={p.id} className={`polaroid ${frame ? '' : 'plain'}`} initial={{ opacity: 0, y: -40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} whileHover={{ scale: 1.06, rotate: 0 }} style={{ rotate: [5, 0, -5, -10, 6, 5, -5, -10][i % 8] }} onClick={() => setOpen(p)}>
              <span className="window">{cover ? <Media src={cover} alt="" /> : 'your art'}</span>
              {frame && <img className="frame" src={frame} alt="" />}
              <span className="label">{p.name}</span>
            </motion.button>
          );
        })}
      </div>
      )}
      <AnimatePresence>
        {open && (
          <Modal onClose={() => setOpen(null)}>
            <h3>{open.name}</h3>
            <small>{open.type}</small>
            <p>{open.about}</p>
            {imagesFor(open.id).map((src) => <Media key={src} src={src} alt={open.name} controls />)}
          </Modal>
        )}
      </AnimatePresence>
    </div>
  );
}
