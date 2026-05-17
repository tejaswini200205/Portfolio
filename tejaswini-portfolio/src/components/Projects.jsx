import { motion } from 'framer-motion'

const projects = [
  {
    title: 'Spotify Clone',
    year: '2024',
    stack: ['React.js', 'MERN Stack', 'REST APIs'],
    desc: 'Full-stack music streaming app with user authentication, playlist management, premium subscriptions, and payment gateway integration.',
    link: 'https://github.com/kadalitejaswini',
  },
  {
    title: 'Book Management System',
    year: '2024',
    stack: ['React.js', 'MERN Stack', 'CSS3'],
    desc: 'CRUD application for managing book records with REST API integration, optimised frontend performance, and cross-browser compatibility.',
    link: '#',
  },
  {
    title: 'Audiobook Web App',
    year: '2024',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    desc: 'Browser-based audiobook player with responsive UI, playback controls, event listeners, and JSON-based metadata management.',
    link: '#',
  },
]

export default function Projects() {
  return (
    <section id="projects" style={{ background: 'var(--bg2)' }}>
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="section-label">Portfolio</p>
          <h2 className="section-title">Selected Work</h2>
          <div className="divider" />
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {projects.map((p, i) => (
            <motion.div key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              style={{
                background: 'var(--bg3)', border: '1px solid var(--border)',
                padding: '2rem', display: 'flex', flexDirection: 'column',
                transition: 'border-color 0.3s',
                cursor: 'pointer',
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(201,169,110,0.5)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--text)' }}>{p.title}</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text2)' }}>{p.year}</span>
              </div>

              <p style={{ color: 'var(--text2)', fontSize: '0.9rem', lineHeight: 1.8, flex: 1, marginBottom: '1.5rem' }}>{p.desc}</p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                {p.stack.map(s => (
                  <span key={s} style={{ fontSize: '0.7rem', padding: '0.25rem 0.6rem', border: '1px solid var(--border)', color: 'var(--accent)', letterSpacing: '0.05em' }}>{s}</span>
                ))}
              </div>

              <a href={p.link} target="_blank" rel="noreferrer"
                style={{ fontSize: '0.75rem', color: 'var(--accent)', letterSpacing: '0.15em', textTransform: 'uppercase', textDecoration: 'none' }}>
                View Project →
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}