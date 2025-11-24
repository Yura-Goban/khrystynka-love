// src/components/StarsBackground.jsx
import { useMemo } from 'react'

// Генеруємо зірки поза рендером — чисто, без Math.random у рендері
const generateStars = () => {
  const stars = []
  for (let i = 0; i < 700; i++) {
    stars.push({
      id: i,
      size: Math.random() * 3.5 + 0.5,
      top: Math.random() * 100,
      left: Math.random() * 100,
      delay: Math.random() * 12,
      duration: Math.random() * 12 + 8,
    })
  }
  return stars
}

// Використовуємо useMemo, щоб згенерувати один раз і більше ніколи
const STARS = generateStars()

export default function StarsBackground() {
  const stars = useMemo(() => STARS, [])

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: -10,
      background: '#0a001a',
    }}>
      {/* Градієнтний оверлей */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(135deg, rgba(140,0,255,0.4), transparent 50%, rgba(255,50,150,0.4))',
        pointerEvents: 'none',
      }} />

      {/* Зірки */}
      {stars.map(star => (
        <div
          key={star.id}
          style={{
            position: 'absolute',
            width: star.size + 'px',
            height: star.size + 'px',
            borderRadius: '50%',
            background: '#ffffff',
            top: star.top + '%',
            left: star.left + '%',
            animation: `starPulse ${star.duration}s infinite ease-in-out`,
            animationDelay: star.delay + 's',
            boxShadow: '0 0 30px #e0a8ff, 0 0 70px #ff66cc',
          }}
        />
      ))}
    </div>
  )
}