import { motion } from 'framer-motion'

const certs = [
  { name: 'Python Programming for Everybody', issuer: 'Coursera · University of Michigan' },
  { name: 'C for Everyone', issuer: 'Coursera · University of California' },
  { name: 'AI for Everyone', issuer: 'deeplearning.ai' },
  { name: 'Agile Fundamentals: Scrum & Kanban', issuer: 'Udemy' },
  { name: 'AWS Certified Cloud Practitioner (CLF-C01)', issuer: 'Honeywell' },
]

export default function Certifications() {
  return (
    <section style={{ background: 'var(--bg2)' }}>
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="section-label">Learning</p>
          <h2 className="section-title">Certifications</h2>
          <div className="divider" />
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
          {certs.map((c, i) => (
            <motion.div key={c.name}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              style={{
                display: 'flex', gap: '1rem', alignItems: 'flex-start',
                padding: '1.25rem', border: '1px solid var(--border)', background: 'var(--bg3)',
              }}
            >
              <span style={{ color: 'var(--accent)', fontSize: '1.2rem', flexShrink: 0, marginTop: '0.1rem' }}>◈</span>
              <div>
                <p style={{ color: 'var(--text)', fontSize: '0.9rem', lineHeight: 1.5, marginBottom: '0.25rem' }}>{c.name}</p>
                <p style={{ color: 'var(--text2)', fontSize: '0.75rem', letterSpacing: '0.05em' }}>{c.issuer}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}