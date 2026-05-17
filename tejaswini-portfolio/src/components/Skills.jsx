import { motion } from 'framer-motion'

const categories = [
  { label: 'Languages', items: ['JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3'] },
  { label: 'Frameworks & Libraries', items: ['React.js', 'Redux', 'Framer Motion'] },
  { label: 'Tools & Platforms', items: ['Git', 'GitHub', 'JIRA', 'SonarQube'] },
  { label: 'Backend & DB', items: ['REST APIs', 'MongoDB', 'Node.js'] },
  { label: 'Cloud & DevOps', items: ['AWS', 'SSR', 'SSG'] },
  { label: 'Methodologies', items: ['Agile', 'Scrum', 'State Management', 'Code Review'] },
]

export default function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="section-label">Expertise</p>
          <h2 className="section-title">Technical Skills</h2>
          <div className="divider" />
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
          {categories.map((cat, i) => (
            <motion.div key={cat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              style={{ border: '1px solid var(--border)', padding: '1.5rem', background: 'var(--bg2)' }}
            >
              <p style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '1rem' }}>{cat.label}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {cat.items.map(item => (
                  <span key={item} style={{
                    fontSize: '0.8rem', padding: '0.3rem 0.7rem',
                    background: 'var(--bg3)', color: 'var(--text2)',
                    border: '1px solid var(--border)',
                  }}>{item}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}