// src/components/FinalMessage.jsx
import { motion } from 'framer-motion' // eslint-disable-line no-unused-vars

export default function FinalMessage() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 5.8, duration: 2.5, ease: "easeOut" }}
      style={{
        margin: '4rem 0',
        fontSize: 'clamp(4.8rem, 13vw, 12rem)',
        fontWeight: 900,
        background: 'linear-gradient(to right, #fda4af, #d8b4fe, #a5f3fc)',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        textShadow: '0 0 180px #ff3399',
        lineHeight: 1,
      }}
    >
      Ти — моє завжди
    </motion.div>
  )
}