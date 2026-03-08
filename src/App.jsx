import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Star, Crown, Heart, Gift, Camera } from 'lucide-react';
import tranImage from './assets/Tran.jpg';
import './index.css';

// --- Particle Background System ---
const MagicalParticles = () => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const generateParticles = () => {
      return Array.from({ length: 45 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        animationDuration: Math.random() * 8 + 6,
        animationDelay: Math.random() * 15,
        size: Math.random() * 20 + 8,
        type: Math.random() > 0.6 ? 'star' : (Math.random() > 0.3 ? 'sparkle' : 'heart'),
        opacity: Math.random() * 0.5 + 0.2
      }));
    };
    setParticles(generateParticles());
  }, []);

  return (
    <div className="petals-container">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          style={{ position: 'absolute', left: `${p.left}%`, top: '-5%' }}
          animate={{
            top: '110%',
            rotate: [0, 180, 360, 540],
            x: [0, Math.random() * 80 - 40, Math.random() * 80 - 40, 0],
            scale: [1, 1.2, 0.8, 1]
          }}
          transition={{
            duration: p.animationDuration,
            delay: p.animationDelay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {p.type === 'star' && <Star size={p.size} color="#FFD700" fill="#FFD700" opacity={p.opacity} />}
          {p.type === 'sparkle' && <Sparkles size={p.size} color="#E6E6FA" fill="#E6E6FA" opacity={p.opacity} />}
          {p.type === 'heart' && <Heart size={p.size} color="#FF69B4" fill="#FF69B4" opacity={p.opacity} />}
        </motion.div>
      ))}
    </div>
  );
};

// --- Typewriter Effect Component ---
const TypewriterText = ({ text, delay = 0 }) => {
  const [displayText, setDisplayText] = useState('');

  useEffect(() => {
    let i = 0;
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        setDisplayText(prev => {
          if (i < text.length) return prev + text.charAt(i);
          clearInterval(interval);
          return prev;
        });
        i++;
      }, 50); // Typing speed
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timer);
  }, [text, delay]);

  return <span>{displayText}</span>;
}

const App = () => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [giftOpened, setGiftOpened] = useState(false);

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0, scale: 0.9, rotateX: -10 },
    visible: {
      opacity: 1,
      scale: 1,
      rotateX: 0,
      transition: { duration: 1.5, type: 'spring', staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: "easeOut" } }
  };

  const photoVariants = {
    hidden: { opacity: 0, scale: 0.5, rotateY: 90 },
    visible: {
      opacity: 1,
      scale: 1,
      rotateY: 0,
      transition: { duration: 1.5, type: "spring", bounce: 0.6 }
    },
    hover: {
      scale: 1.05,
      rotateZ: 2,
      boxShadow: "0 0 40px rgba(255, 215, 0, 0.6)",
      transition: { duration: 0.4 }
    }
  };

  return (
    <div className="app-container">
      {/* Dynamic Backgrounds */}
      <div className="bg-glow"></div>
      <div className="bg-glow alt-glow"></div>
      <MagicalParticles />

      <AnimatePresence mode="wait">
        {!isFlipped ? (
          // --- FRONT OF CARD ---
          <motion.div
            key="front"
            className="glass-card"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, rotateY: -90, transition: { duration: 0.5 } }}
          >
            <div className="glass-layer"></div>
            <div className="card-border-glow"></div>

            {/* Decorative Corners */}
            <div className="corner-decor top-left">✧</div>
            <div className="corner-decor top-right">✧</div>
            <div className="corner-decor bottom-left">✧</div>
            <div className="corner-decor bottom-right">✧</div>

            <motion.div
              animate={{ y: [-10, 10, -10], rotate: [0, 5, -5, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              style={{ position: 'absolute', top: '30px', right: '40px' }}
            >
              <Crown className="accent-icon" size={32} color="#FFD700" />
            </motion.div>

            {/* Interactive Photo */}
            <motion.div
              className="image-container premium-frame"
              variants={photoVariants}
              whileHover="hover"
            >
              <div className="image-inner">
                <img src={tranImage} alt="Thư Đoàn" className="photo" onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://images.unsplash.com/photo-1516081146c03-519280ef1ce4?w=500&q=80"; // Fallback beautiful image
                }} />
                <div className="photo-overlay">
                  <Camera size={24} color="#FFF" />
                </div>
              </div>
            </motion.div>

            {/* Texts */}
            <motion.div variants={itemVariants} className="title-wrapper">
              <h2 className="subtitle">
                <Sparkles size={16} style={{ display: 'inline', marginRight: '8px' }} />
                Happy Women's Day 8/3
                <Sparkles size={16} style={{ display: 'inline', marginLeft: '8px' }} />
              </h2>
              <h1 className="title neon-text">
                最高のお姉ちゃん、<br />
                <span className="name-highlight">Thư Đoàn</span> へ
              </h1>
            </motion.div>

            <motion.div className="message premium-message" variants={itemVariants}>
              <p>
                <b>3月8日おめでとう！🌸</b><br />
                <TypewriterText text="お姉ちゃん、いつまでも美しくて、明るくて、最高でいてね！" delay={1500} /><br /><br />
                <TypewriterText text="ITセールスで大成功して、お金が川のように流れ込んできますように！💸💸💸" delay={3500} /><br />
                <TypewriterText text="家族みんな大好きだよ！✨" delay={6500} />
              </p>
            </motion.div>

            {/* Interactive Buttons */}
            <motion.div className="button-group" variants={itemVariants}>
              <motion.button
                className="gift-button primary"
                whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(255, 215, 0, 0.8)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsFlipped(true)}
              >
                <Gift size={20} /> 特別なメッセージを見る
              </motion.button>
            </motion.div>
          </motion.div>
        ) : (
          // --- BACK OF CARD (Secret Area) ---
          <motion.div
            key="back"
            className="glass-card secret-card"
            initial={{ opacity: 0, rotateY: 90 }}
            animate={{ opacity: 1, rotateY: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.6, type: "spring" }}
          >
            <div className="glass-layer back-layer"></div>

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: giftOpened ? 1.5 : 1, rotate: giftOpened ? 360 : 0 }}
              transition={{ duration: 1, type: "spring" }}
              className="center-icon"
            >
              {giftOpened ? <Crown size={80} color="#FFD700" /> : <Gift size={80} color="#FF69B4" />}
            </motion.div>

            <h2 className="secret-title">
              {giftOpened ? "Chị gái mãi đỉnhhhhh! 🎉" : "Một món quà bí mật..."}
            </h2>

            <p className="secret-message">
              {giftOpened
                ? "Chúc Thư Đoàn chốt sale mỏi tay, tiền về ngập két, nhan sắc thăng hạng không phanh! Lênnnnn!!! 🚀💴💰"
                : "Nhấn vào nút bên dưới để mở quà nha!"}
            </p>

            <div className="button-group">
              {!giftOpened && (
                <motion.button
                  className="gift-button primary"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setGiftOpened(true)}
                >
                  🎁 Mở Quà
                </motion.button>
              )}
              <motion.button
                className="gift-button secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setIsFlipped(false);
                  setTimeout(() => setGiftOpened(false), 500); // reset after flip
                }}
              >
                Trở lại
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
