import { FlipBook } from './FlipBook';
import { asset } from './asset';

export function Work() {
  const sticker = asset('plu-work');

  return (
    <div id="work" className="work">
      {sticker ? <img className="soon-sticker" src={sticker} alt="My work" /> : <h2>My work</h2>}
      <FlipBook />
    </div>
  );
}