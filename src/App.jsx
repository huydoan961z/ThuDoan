import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Star } from 'lucide-react';
import tranImage from './assets/Tran.jpg';
import './index.css';

const FallingPetals = () => {
  const [petals, setPetals] = useState([]);

  useEffect(() => {
    // Generate petals with random properties
    const generatePetals = () => {
      return Array.from({ length: 30 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100, // random start horizontal position
        animationDuration: Math.random() * 5 + 5, // random speed
        animationDelay: Math.random() * 10, // stagger the start
        size: Math.random() * 15 + 10,
        type: Math.random() > 0.5 ? 'heart' : 'star',
      }));
    };

    setPetals(generatePetals());
  }, []);

  return (
    <div className="petals-container">
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          style={{
            position: 'absolute',
            left: `${petal.left}%`,
            top: '-5%',
          }}
          animate={{
            top: '110%',
            rotate: [0, 90, 180, 270, 360],
            x: [0, Math.random() * 50 - 25, 0],
          }}
          transition={{
            duration: petal.animationDuration,
            delay: petal.animationDelay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {petal.type === 'heart' ? (
            <Heart size={petal.size} color="#ff4d85" fill="#ff4d85" opacity={0.4} />
          ) : (
            <Star size={petal.size} color="#ffd1dc" fill="#ffd1dc" opacity={0.4} />
          )}
        </motion.div>
      ))}
    </div>
  );
};

const App = () => {
  const [showRibbon, setShowRibbon] = useState(true);

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1, staggerChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const photoVariants = {
    hidden: { opacity: 0, scale: 0.8, rotate: -10 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: { duration: 1.2, type: "spring", bounce: 0.5 }
    }
  };

  return (
    <div className="app-container">
      {/* Background Ambience */}
      <div className="bg-glow"></div>
      <FallingPetals />

      <motion.div
        className="glass-card"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="glass-layer"></div>

        {/* Floating Sparkles around the card */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
          transition={{ repeat: Infinity, duration: 3 }}
          style={{ position: 'absolute', top: '20px', right: '30px' }}
        >
          <Sparkles className="accent-icon" size={24} />
        </motion.div>

        <motion.div
          animate={{ scale: [1, 1.3, 1], rotate: [0, -15, 15, 0] }}
          transition={{ repeat: Infinity, duration: 4 }}
          style={{ position: 'absolute', bottom: '40px', left: '30px' }}
        >
          <Heart className="accent-icon" size={20} fill="#ff4d85" />
        </motion.div>

        {/* Centered Photo */}
        <motion.div className="image-container" variants={photoVariants}>
          <div className="image-inner">
            <img src={tranImage} alt="Trân" className="photo" />
          </div>
        </motion.div>

        {/* Texts */}
        <motion.h2 className="subtitle" variants={itemVariants}>
          Happy Women's Day 8/3
        </motion.h2>

        <motion.h1 className="title" variants={itemVariants}>
          Mừng ngày của Trân
        </motion.h1>

        <motion.p className="message" variants={itemVariants}>
          Chúc mừng ngày mùng 8 tháng 3! Chúc Trân luôn xinh đẹp, rạng rỡ và hạnh phúc không chỉ trong ngày đặc biệt này mà còn trong từng khoảnh khắc của cuộc sống. Hopefully this relationship still go on . Shine for the nighttt! 💖
        </motion.p>

        {/* Interactive Button */}
        <motion.button
          className="gift-button"
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => alert('Love yah nhiều lắm! ❤️💖💝')}
        >
          <Heart size={20} fill="white" /> Nhận quà tàng hình nè!
        </motion.button>
      </motion.div>
    </div>
  );
};

export default App;
