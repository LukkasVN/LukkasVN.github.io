import { useEffect, useRef, useState } from 'react';
import { publishedGames } from '../data/publishedGames';
import { socials } from '../data/socials';
import { useLanguage } from '../i18n/LanguageContext';
import { strings } from '../i18n/strings';
import trailerVideo from '../assets/hero/vbbo-trailer-720.mp4';
import trailerVideoMobile from '../assets/hero/vbbo-trailer-480.mp4';
import trailerBackdrop from '../assets/hero/vbbo-trailer-backdrop.mp4';
import trailerPoster from '../assets/hero/vbbo-trailer-poster.jpg';
import { socialIcons } from './SocialIcons';
import './Hero.css';

const latestGame = publishedGames.find((game) => game.id === 'very-busy-business-owner');

export default function Hero() {
  const { lang } = useLanguage();
  const t = strings[lang].hero;

  return (
    <header className="hero">
      <HeroVideoBackground />
      <div className="wrap hero-inner">
        <h1>Lucas Varela Negro</h1>
        <p className="tagline">{t.tagline}</p>
        <div className="roles-line mono">
          {t.roles.map((role, i) => (
            <span key={role}>
              {i > 0 && <span className="dot">·</span>}
              {role}
            </span>
          ))}
        </div>
        <div className="hero-socials">
          {socials.map((social) => {
            const Icon = socialIcons[social.id];
            return (
              <a
                key={social.id}
                className="hero-social-icon"
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.name}
                title={social.name}
              >
                <Icon />
                {social.id === 'linktree' && <span className="hero-social-tag mono">HUB</span>}
              </a>
            );
          })}
        </div>
        <div className="hero-cta">
          <a className="btn game-btn" href="#projects">
            {t.ctaGhost}
          </a>
          <a className="btn game-btn" href="#contact">
            {t.ctaPrimary}
          </a>
          <a
            className="btn game-btn game-btn-primary"
            href={latestGame.href}
            target="_blank"
            rel="noreferrer"
          >
            {t.ctaGame}
          </a>
        </div>
      </div>
    </header>
  );
}

const SYNC_TOLERANCE = 0.3;
const MOBILE_QUERY = '(max-width: 760px)';

function HeroVideoBackground() {
  const frameRef = useRef(null);
  const backdropRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [isMobile] = useState(() => window.matchMedia(MOBILE_QUERY).matches);

  useEffect(() => {
    const frame = frameRef.current;
    const backdrop = backdropRef.current;
    if (!frame || !backdrop) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      frame.pause();
      backdrop.pause();
      return undefined;
    }

    function syncBackdrop() {
      if (Math.abs(backdrop.currentTime - frame.currentTime) > SYNC_TOLERANCE) {
        backdrop.currentTime = frame.currentTime;
      }
      if (backdrop.paused && !frame.paused) backdrop.play().catch(() => {});
    }

    frame.addEventListener('timeupdate', syncBackdrop);
    frame.addEventListener('seeked', syncBackdrop);
    return () => {
      frame.removeEventListener('timeupdate', syncBackdrop);
      frame.removeEventListener('seeked', syncBackdrop);
    };
  }, []);

  const activeClass = ready ? ' active' : '';

  return (
    <div className="hero-video-bg" aria-hidden="true">
      <video
        ref={backdropRef}
        className={`hero-video-backdrop${activeClass}`}
        src={trailerBackdrop}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        tabIndex="-1"
      />
      <video
        ref={frameRef}
        className={`hero-video-frame${activeClass}`}
        src={isMobile ? trailerVideoMobile : trailerVideo}
        poster={trailerPoster}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        tabIndex="-1"
        onCanPlay={() => setReady(true)}
      />
      <div className="hero-video-overlay" aria-hidden="true" />
    </div>
  );
}
