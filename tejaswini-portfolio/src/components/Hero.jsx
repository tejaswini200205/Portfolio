import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section id="hero" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden', padding: '0' }}>

      {/* Background grain */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 80% 60% at 60% 40%, rgba(201,169,110,0.07) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="container">
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="section-label"
        >Frontend Developer · Hyderabad, India</motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.8 }}
          style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(3.5rem, 9vw, 8rem)',
            fontWeight: 300, lineHeight: 1.0, color: 'var(--text)', marginBottom: '1.5rem', letterSpacing: '-0.01em',
          }}
        >
          Tejaswini<br />
          <em style={{ color: 'var(--accent)', fontStyle: 'italic' }}>Kadali</em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
          style={{ maxWidth: '500px', color: 'var(--text2)', fontSize: '1rem', lineHeight: 1.8, marginBottom: '2.5rem' }}
        >
          Crafting scalable, performant web experiences with React.js — 2+ years building elegant UIs within Agile teams.
        </motion.p>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <a href="#projects" style={{
            padding: '0.75rem 2rem', border: '1px solid var(--accent)',
            color: 'var(--accent)', textDecoration: 'none', fontSize: '0.8rem',
            letterSpacing: '0.15em', textTransform: 'uppercase',
            transition: 'all 0.3s',
          }}
            onMouseEnter={e => { e.target.style.background = 'var(--accent)'; e.target.style.color = 'var(--bg)' }}
            onMouseLeave={e => { e.target.style.background = 'transparent'; e.target.style.color = 'var(--accent)' }}
          >View Work</a>

          <a href="mailto:kadalitejaswini@gmail.com" style={{
            padding: '0.75rem 2rem', color: 'var(--text2)',
            textDecoration: 'none', fontSize: '0.8rem',
            letterSpacing: '0.15em', textTransform: 'uppercase',
            transition: 'color 0.2s',
          }}
            onMouseEnter={e => e.target.style.color = 'var(--text)'}
            onMouseLeave={e => e.target.style.color = 'var(--text2)'}
          >Get in Touch →</a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }}
        style={{ position: 'absolute', bottom: '2.5rem', left: '50%', transform: 'translateX(-50%)', color: 'var(--text2)', fontSize: '0.7rem', letterSpacing: '0.2em', textAlign: 'center' }}
      >
        <div style={{ width: '1px', height: '40px', background: 'var(--border)', margin: '0 auto 0.5rem' }} />
        SCROLL
      </motion.div>
    </section>
  )
}