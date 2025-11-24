// src/components/LoveLines.jsx
import { motion } from 'framer-motion' // eslint-disable-line no-unused-vars

const lines = [
  "Мені снився сон…",
  "ніби я шукав тебе серед мільйонів світів.",
  "І коли ти глянула — усе зупинилось.",
  "Ти стала моїм світлом.",
  "Моїм теплом. Моїм спокоєм.",
  "Я дихав наполовину… поки не зустрів тебе.",
  "Ти — мій вогонь.",
  "Моя слабкість. Моя сила.",
  "Я шукатиму тебе в тисячі життів.",
  "І завжди повертатимусь до тебе.",
  "Бо ти — моє «назавжди».",
  "♡"
]

export default function LoveLines() {
  return (
    <div style={{ margin: '2rem 0' }}>
      {lines.map((line, i) => (
        <motion.p
          key={i}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.3, delay: i * 0.38 }}
          style={{
            fontSize: 'clamp(1.7rem, 4.8vw, 3.6rem)',
            fontWeight: 300,
            lineHeight: 1.5,
            margin: '1.2rem 0',
            textShadow: '0 0 50px #ff3399',
            background: i % 3 === 1 ? 'linear-gradient(90deg, #ff3399, #aa00ff)' : 'none',
            WebkitBackgroundClip: i % 3 === 1 ? 'text' : 'initial',
            backgroundClip: i % 3 === 1 ? 'text' : 'initial',
            WebkitTextFillColor: i % 3 === 1 ? 'transparent' : '#e6d0ff',
          }}
        >
          {line}
        </motion.p>
      ))}
    </div>
  )
}