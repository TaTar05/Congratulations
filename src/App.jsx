import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { ArrowDown, Heart, ChevronRight } from 'lucide-react';
import { content } from './content.js';

const defaultPhotos = [
  '/images/tar/tar-01.png',
  '/images/tar/tar-02.png',
  '/images/tar/tar-03.png',
  '/images/tar/tar-04.png',
];

// ฉากเปิดกล่องของขวัญ
function MysteryBox({ onOpen }) {
  const [isOpening, setIsOpening] = useState(false);

  function openGift() {
    if (isOpening) return;
    setIsOpening(true);
    window.setTimeout(onOpen, 1500);
  }

  return (
    <motion.main
      className="intro"
      exit={{ opacity: 0, scale: 1.04, filter: 'blur(8px)' }}
      transition={{ duration: 0.8 }}
    >
      <Sparkles count={36} />
      <div className="intro-glow" />

      <motion.div
        className="intro-copy"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <span className="eyebrow">{content.opening.eyebrow}</span>
        <h1>{content.opening.greeting} <span>♡</span></h1>
        <p>{content.opening.subtitle}</p>
      </motion.div>

      <motion.button
        className={`gift ${isOpening ? 'is-opening' : ''}`}
        onClick={openGift}
        aria-label="เปิดกล่องของขวัญ"
        whileHover={!isOpening ? { scale: 1.04 } : {}}
        whileTap={!isOpening ? { scale: 0.96 } : {}}
      >
        <span className="gift-halo" />
        <span className="gift-shadow" />
        <span className="gift-box">
          <i className="gift-ribbon-v" /><i className="gift-ribbon-h" />
          <i className="gift-bow" /><i className="gift-lid" /><i className="gift-light" />
        </span>
        <span className="gift-spark s1">✦</span>
        <span className="gift-spark s2">✧</span>
        <span className="gift-spark s3">♡</span>
      </motion.button>

      <motion.div
        className="tap-hint"
        animate={{ y: [0, 6, 0], opacity: [0.65, 1, 0.65] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ArrowDown size={15} /><span>{content.opening.instruction}</span>
      </motion.div>
      <span className="intro-footer">{content.opening.footer}</span>
    </motion.main>
  );
}

// จุดแสงตกแต่งพื้นหลัง
function Sparkles({ count }) {
  return (
    <div className="stars" aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <i
          key={index}
          style={{
            '--x': `${(index * 47 + 7) % 100}%`,
            '--y': `${(index * 71 + 11) % 100}%`,
            '--delay': `${(index % 9) * -0.7}s`,
            '--size': `${2 + (index % 3)}px`,
          }}
        />
      ))}
    </div>
  );
}

// ดอกไม้ใช้รูปที่ผู้ชมเลือกมาเป็นกลีบ
function FlowerBouquet({ photos, isBlooming, onOpenPhoto }) {
  return (
    <div className={`bouquet-wrap ${isBlooming ? 'is-blooming' : ''}`} aria-label="ช่อดอกไม้จากภาพถ่าย 4 ภาพ">
      <div className="bouquet-glow" />
      <svg className="bouquet-stems" viewBox="0 0 360 360" aria-hidden="true">
        <path d="M76 84 C88 190 126 244 180 310" />
        <path d="M164 54 C164 170 169 240 180 310" />
        <path d="M250 78 C237 176 211 247 180 310" />
        <path d="M304 150 C275 224 224 269 180 310" />
        <path d="M115 193 C95 173 82 174 72 180 C83 198 99 202 115 193" />
        <path d="M235 210 C260 188 278 191 288 199 C275 217 254 220 235 210" />
      </svg>
      <div className="bouquet-blooms">
        {photos.slice(0, 4).map((photo, index) => (
          <motion.button
            className={`bouquet-bloom bloom-${index + 1}`} key={photo} type="button"
            initial={{ scale: 0.1, opacity: 0, y: 18 }}
            animate={isBlooming ? { scale: 1, opacity: 1, y: 0 } : { scale: 0.1, opacity: 0, y: 18 }}
            transition={{ duration: 0.8, delay: index * 0.18, ease: [0.2, 0.8, 0.2, 1] }}
            whileHover={{ scale: 1.07 }}
            onClick={() => onOpenPhoto(index)}
            aria-label={`ดูภาพที่ ${index + 1}`}
          >
            <img src={photo} alt={`ภาพถ่าย ${index + 1}`} />
            <span>♡</span>
          </motion.button>
        ))}
      </div>
      <div className="bouquet-tie"><i />♡<i /></div>
      <span className="bouquet-ribbon" />
    </div>
  );
}

// ฉากแสดงความยินดีและดอกไม้แห่งความทรงจำ
function Celebration({ onShowLetter }) {
  const photos = defaultPhotos;
  const [noteIndex, setNoteIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const flowerRef = useRef(null);
  const isBlooming = useInView(flowerRef, { once: true, amount: 0.35 });

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNoteIndex(index => (index + 1) % content.flower.floatingNotes.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <motion.main
      className="celebration"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}
    >
      <div className="celebrate-wash" />
      <Sparkles count={20} />
      <Confetti />

      <header className="celebrate-head">
        <span className="tiny-rule" />{content.celebration.eyebrow}<span className="tiny-rule" />
      </header>

      <motion.section
        className="hero-message"
        initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.9 }}
      >
        <span className="overline">{content.celebration.overline}</span>
        <h2>{content.celebration.title}<span className="period">.</span></h2>
        <div className="you-did-it">{content.celebration.achievement} <span>♡</span></div>
        <p className="thai-congrats">{content.celebration.thaiTitle}</p>
        <p className="thai-sub">{content.celebration.thaiMessage.split('\n').map((line, i) => <React.Fragment key={i}>{i > 0 && <br />}{line}</React.Fragment>)}</p>
      </motion.section>

      <div className="name-line">
        <span>{content.recipient.fullName}</span><b>·</b>
        <span>{content.recipient.nickname} ♡</span>
      </div>

      <section className="memory-scene">
        <div className="floating-note note-left">
          <span>ข้อความจากเรา</span>
          <AnimatePresence mode="wait">
            <motion.p
              key={noteIndex}
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
            >{content.flower.floatingNotes[noteIndex]}</motion.p>
          </AnimatePresence>
        </div>

        <div className="flower-heading" ref={flowerRef}>
          <span>Congratulations na</span>
          <p>{content.flower.subtitle}</p>
        </div>
        <FlowerBouquet
          photos={photos}
          isBlooming={isBlooming}
          onOpenPhoto={setLightboxIndex}
        />

        <div className="floating-note note-right">
          <span>{content.flower.playfulNote}</span>
          <p>{content.flower.message.split('\n').map((line, i) => <React.Fragment key={i}>{i > 0 && <br />}{line}</React.Fragment>)}</p>
          <span className="note-heart">♡</span>
        </div>
      </section>

      <motion.div className="flower-reveal-copy" initial={{ opacity: 0, y: 12 }} animate={isBlooming ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }} transition={{ delay: 1.2, duration: 0.7 }}>
        <h3>{content.flower.revealTitle}</h3>
        <p>{content.flower.message}</p>
        <span>{content.flower.playfulNote}</span>
      </motion.div>

      <div className="flower-hint">{content.flower.photoHint}</div>
      <div className="flower-final-message">{content.flower.finalMessage.split('\n').map((line, i) => <React.Fragment key={i}>{i > 0 && <br />}{line}</React.Fragment>)}</div>

      <div className="scroll-prompt"><span>{content.celebration.letterPrompt}</span><ChevronRight size={15} /></div>
      <button className="letter-cta" onClick={onShowLetter}>{content.celebration.letterButton} <span>♡</span></button>
      <footer className="celebrate-footer">{content.celebration.footer} <span>♡</span></footer>

      <AnimatePresence>
        {lightboxIndex !== null && photos[lightboxIndex] && (
          <motion.div className="photo-lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLightboxIndex(null)}>
            <button className="lightbox-close" aria-label="ปิดภาพ" onClick={() => setLightboxIndex(null)}>×</button>
            <motion.img src={photos[lightboxIndex]} alt={`ภาพของเรา ${lightboxIndex + 1}`} initial={{ scale: 0.9 }} animate={{ scale: 1 }} onClick={event => event.stopPropagation()} />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.main>
  );
}

function Confetti() {
  return (
    <div className="confetti" aria-hidden="true">
      {Array.from({ length: 42 }, (_, index) => (
        <i key={index} style={{ '--i': index, '--left': `${(index * 37) % 100}%` }} />
      ))}
    </div>
  );
}

// ฉากจดหมายส่วนตัว
function Letter({ onClose }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div className="letter-screen" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Sparkles count={18} />
      <button className="close-letter" onClick={onClose}>← <span>{content.letter.backButton}</span></button>
      <div className="letter-glow" />

      <motion.div
        className={`envelope ${isOpen ? 'opened' : ''}`}
        initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
      >
        <div className="envelope-back" />
        <div className="letter-paper">
          <span className="letter-kicker">{content.letter.eyebrow}</span>
          <div className="letter-copy">
            <p>{content.letter.greeting}</p>
            {content.letter.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph.split('\n').map((line, lineIndex) => <React.Fragment key={lineIndex}>{lineIndex > 0 && <br />}{line}</React.Fragment>)}</p>
            ))}
            <p className="last-line">{content.letter.finalMessage.split('\n').map((line, index) => <React.Fragment key={index}>{index > 0 && <br />}{line}</React.Fragment>)} <span>♡</span></p>
          </div>
          <div className="letter-sign">{content.letter.signature} <span>♡</span></div>
        </div>
        <div className="envelope-front" /><div className="envelope-flap" /><div className="seal">♡</div>
      </motion.div>

      {!isOpen && (
        <motion.button
          className="open-letter" onClick={() => setIsOpen(true)}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
        >{content.letter.openButton} <span>♡</span></motion.button>
      )}

      {isOpen && (
        <motion.div className="letter-ending" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
          <h2>{content.letter.closingTitle}</h2>
          <p>{content.letter.closingSubtitle} <span>♡</span></p>
          <button onClick={onClose}>{content.letter.closingButton} <Heart size={14} /></button>
        </motion.div>
      )}
    </motion.div>
  );
}

export default function App() {
  const [scene, setScene] = useState('intro');

  return (
    <AnimatePresence mode="wait">
      {scene === 'intro' ? (
        <MysteryBox key="intro" onOpen={() => setScene('celebration')} />
      ) : scene === 'letter' ? (
        <Letter key="letter" onClose={() => setScene('celebration')} />
      ) : (
        <Celebration key="celebration" onShowLetter={() => setScene('letter')} />
      )}
    </AnimatePresence>
  );
}
