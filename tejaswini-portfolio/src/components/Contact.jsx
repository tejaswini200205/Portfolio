import { motion } from 'framer-motion'

export default function Contact() {
  return (
    <section id="contact" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          <p className="section-label">Let's Connect</p>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 6vw, 5rem)',
            fontWeight: 300, color: 'var(--text)', marginBottom: '1rem', lineHeight: 1.1,
          }}>
            Open to opportunities
          </h2>
          <div className="divider" style={{ margin: '1.5rem auto 2rem' }} />
          <p style={{ color: 'var(--text2)', maxWidth: '400px', margin: '0 auto 2.5rem', lineHeight: 1.9 }}>
            Whether you have a role, a project, or just want to say hello — my inbox is always open.
          </p>

          <a href="mailto:kadalitejaswini@gmail.com" style={{
            display: 'inline-block', padding: '1rem 3rem',
            border: '1px solid var(--accent)', color: 'var(--accent)',
            textDecoration: 'none', fontSize: '0.8rem',
            letterSpacing: '0.2em', textTransform: 'uppercase',
            transition: 'all 0.3s', marginBottom: '2.5rem',
          }}
            onMouseEnter={e => { e.target.style.background = 'var(--accent)'; e.target.style.color = 'var(--bg)' }}
            onMouseLeave={e => { e.target.style.background = 'transparent'; e.target.style.color = 'var(--accent)' }}
          >kadalitejaswini@gmail.com</a>

          <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center' }}>
            {[
              ['LinkedIn', 'https://www.linkedin.com/in/tejaswini-kadali/'],
              ['GitHub', 'https://github.com/kadalitejaswini'],
              ['Phone', 'tel:+918897731495'],
            ].map(([label, href]) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" style={{
                color: 'var(--text2)', textDecoration: 'none', fontSize: '0.8rem',
                letterSpacing: '0.1em', transition: 'color 0.2s',
              }}
                onMouseEnter={e => e.target.style.color = 'var(--accent)'}
                onMouseLeave={e => e.target.style.color = 'var(--text2)'}
              >{label}</a>
            ))}
          </div>
        </motion.div>
      </div>

      <footer style={{ position: 'absolute', bottom: '2rem', left: 0, right: 0, textAlign: 'center', color: 'var(--text2)', fontSize: '0.75rem', letterSpacing: '0.1em' }}>
        © 2024 Tejaswini Kadali · Designed & Built with React
      </footer>
    </section>
  )
}