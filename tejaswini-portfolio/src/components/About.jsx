import { motion } from 'framer-motion'

export default function About() {
  return (
    <section id="about" style={{ background: 'var(--bg2)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="section-label">About Me</p>
            <h2 className="section-title">Building the web, one component at a time</h2>
            <div className="divider" />
            <p style={{ color: 'var(--text2)', lineHeight: 1.9, marginBottom: '1.5rem' }}>
              I'm a Frontend Developer with 2+ years of experience building scalable, user-centric web applications using React.js at Cybage Software.
            </p>
            <p style={{ color: 'var(--text2)', lineHeight: 1.9 }}>
              I specialise in translating UI/UX designs into high-quality code, integrating RESTful APIs, and optimising performance through SSR and SSG — all within Agile/Scrum workflows.
            </p>

            <div style={{ display: 'flex', gap: '2rem', marginTop: '2.5rem' }}>
              {[['2+', 'Years Experience'], ['5+', 'Projects Shipped'], ['5', 'Certifications']].map(([num, label]) => (
                <div key={label}>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', fontWeight: 300, color: 'var(--accent)', lineHeight: 1 }}>{num}</p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text2)', letterSpacing: '0.1em', marginTop: '0.25rem' }}>{label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {/* Decorative card */}
            <div style={{
              border: '1px solid var(--border)', padding: '2.5rem',
              position: 'relative', background: 'var(--bg3)',
            }}>
              <div style={{
                position: 'absolute', top: '-1px', left: '2rem', right: '2rem', height: '2px',
                background: 'linear-gradient(90deg, transparent, var(--accent), transparent)',
              }} />
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontStyle: 'italic', color: 'var(--text2)', lineHeight: 1.8 }}>
                "Detail-oriented developer passionate about crafting clean, maintainable code and elegant user experiences."
              </p>
              <div style={{ marginTop: '2rem' }}>
                {[
                  ['📍', 'Hyderabad, Telangana'],
                  ['🎓', 'B.Tech IT — MLR Institute of Technology (GPA 8.5/10)'],
                  ['💼', 'Cybage Software Pvt. Ltd.'],
                  ['🔗', 'linkedin.com/in/tejaswini-kadali'],
                ].map(([icon, text]) => (
                  <p key={text} style={{ fontSize: '0.85rem', color: 'var(--text2)', marginBottom: '0.6rem' }}>
                    <span style={{ marginRight: '0.5rem' }}>{icon}</span>{text}
                  </p>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}