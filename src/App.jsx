import './App.css';
import { TypingAnimation } from './components/typing-animation';
import { Work } from './components/Work';
import { Picnic } from './components/Picnic';
import { asset } from './components/asset';
import heroAppleBg from './assets/hero-apple-bg.png';
import wormHole from './assets/worm-hole.svg';
import wormBody from './assets/worm-body.svg';

export default function App() {
  return (
    <div className="portfolio-page">
      <header className="navbar">
        <nav className="nav-links">
          <a href="#work">work</a>
          <a href="#about">about</a>
          <a href="#contact" className="btn-lime">contact</a>
        </nav>
      </header>

      {/* 1. HERO APPLE SECTION */}
      <section className="hero-section">
        <img src={heroAppleBg} alt="" className="hero-bg-img" />

        <div className="hero-overlay">
          {/* Left Bio + Right Wiggling Worm */}
          <div className="hero-main">
            <div className="hero-bio">
              <TypingAnimation>Hi! I’m Audree.</TypingAnimation>
              <p className="hero-description">
                
                I am a passionate designer aiming to create meaningful
                experiences for users around the world.
              </p>
              <a href="#work" className="btn-lime">view projects</a>
            </div>

            <div className="worm-wrapper" title="Say hi!">
              <img src={wormHole} alt="" className="worm-hole" />
              <img src={wormBody} alt="Wiggling apple worm" className="worm-body" />
            </div>
          </div>
        </div>
      </section>

      <main className="grass" style={asset('grass') && { backgroundImage: `url(${asset('grass')})` }}>
        <div className="gingham" />
        <Work />
        <Picnic />
      </main>
    </div>
  );
}
