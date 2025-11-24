// src/App.jsx
import { motion } from 'framer-motion' // eslint-disable-line no-unused-vars
import StarsBackground from './components/StarsBackground'
import LoveLines from './components/LoveLines'
import FinalMessage from './components/FinalMessage'

// Генерація сердечок — один раз, без лагів
const HEARTS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: Math.random() * 100 + 'vw',
  duration: Math.random() * 20 + 20,
  delay: Math.random() * 8,
  size: Math.random() * 1.4 + 0.8,
}))

export default function App() {
  return (
    <>
      <StarsBackground />

      {/* Падаючі сердечка — плавно і без лагів */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 5 }}>
        {HEARTS.map(h => (
          <motion.div
            key={h.id}
            initial={{ y: -150 }}
            animate={{ y: '110vh' }}
            transition={{
              duration: h.duration,
              repeat: Infinity,
              delay: h.delay,
              ease: 'linear',
            }}
            style={{
              position: 'absolute',
              left: h.left,
              fontSize: `${h.size * 2.8}rem`,
              opacity: 0.35,
              color: '#ff66cc',
              filter: 'blur(1px)',
            }}
          >
            ♡
          </motion.div>
        ))}
      </div>

      {/* Основний контент — все на одному екрані, плавно */}
      <main style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem 1rem',
        position: 'relative',
        zIndex: 10,
      }}>
        <div style={{ maxWidth: '1000px', width: '100%', textAlign: 'center' }}>

          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4 }}
            style={{
              fontSize: 'clamp(2.8rem, 7vw, 5.5rem)',
              fontWeight: 300,
              color: '#ff99cc',
              textShadow: '0 0 60px #ff3399',
              marginBottom: '2rem',
            }}
          >
            Для моєї Христинки ♡
          </motion.h1>

          <LoveLines />

          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 4.8, duration: 1.8, ease: "backOut" }}
            style={{ margin: '3.5rem 0' }}
          >
            <motion.button
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: '1.6rem 5rem',
                fontSize: 'clamp(2.3rem, 5.5vw, 3.6rem)',
                fontWeight: 'bold',
                borderRadius: '50px',
                background: 'linear-gradient(135deg, #ff3399, #c026d3)',
                color: 'white',
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 20px 60px rgba(255,51,153,0.5)',
                textShadow: '0 0 20px #ff3399',
              }}
              onClick={() => alert('♡ Христинка, ти — моє все. Я кохаю тебе вічно ♡')}
            >
              Торкни мене ♡
            </motion.button>
          </motion.div>

          <FinalMessage />

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 7, duration: 2 }}
            style={{ margin: '3rem 0' }}
          >
            <img
              src="https://via.placeholder.com/420x560/fdf, ffebee/ff99cc?text=♡+Ми+разом+♡"
              alt="Ми з тобою"
              style={{
                maxWidth: '88%',
                borderRadius: '28px',
                boxShadow: '0 0 100px rgba(255,51,153,0.7)',
                border: '8px solid rgba(255,255,255,0.2)',
              }}
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.9 }}
            transition={{ delay: 8.5, duration: 3 }}
            style={{
              fontSize: 'clamp(1.7rem, 4.5vw, 2.5rem)',
              color: '#ffb3d1',
              fontStyle: 'italic',
              marginTop: '2rem',
              lineHeight: 1.6,
            }}
          >
            Ти — моє небо, моє сонце, моє вічне щастя<br />
            З любов’ю, назавжди твій ♡
          </motion.p>

        </div>
      </main>
    </>
  )
}