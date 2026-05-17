import { motion } from 'framer-motion'

const jobs = [
  {
    role: 'Software Engineer',
    company: 'Cybage Software Pvt. Ltd.',
    period: 'May 2024 — Present',
    points: [
      'Developed and maintained React.js web applications within Agile/Scrum environments.',
      'Built reusable component libraries using hooks, state management, and Redux, improving development speed by 30%.',
      'Translated UI/UX wireframes into scalable code using JavaScript (ES6+) and DOM manipulation.',
      'Integrated RESTful APIs and collaborated with backend teams using Git version control.',
      'Optimised performance via SSR and SSG; resolved issues during code reviews and deployment.',
    ],
  },
  {
    role: 'Software Engineer Trainee',
    company: 'Cybage Software Pvt. Ltd.',
    period: 'Nov 2023 — Apr 2024',
    points: [
      'Trained in HTML, CSS, JavaScript, jQuery and JSON; built an Audiobook application as a capstone project.',
      'Used Jira, Confluence, GitHub, and SonarQube for project management and code quality.',
      'Developed React.js applications with reusable components aligned to React core principles.',
      'Collaborated on a full-stack Spotify-clone using MERN stack technologies.',
      'Documented changes and followed Agile project management practices throughout.',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="section-label">Career</p>
          <h2 className="section-title">Experience</h2>
          <div className="divider" />
        </motion.div>

        <div style={{ position: 'relative', paddingLeft: '2rem' }}>
          {/* Timeline line */}
          <div style={{ position: 'absolute', left: '0', top: '8px', bottom: '0', width: '1px', background: 'var(--border)' }} />

          {jobs.map((job, i) => (
            <motion.div key={job.role} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}
              style={{ position: 'relative', marginBottom: '3.5rem' }}
            >
              {/* Dot */}
              <div style={{
                position: 'absolute', left: '-2rem', top: '6px',
                width: '8px', height: '8px', borderRadius: '50%',
                background: i === 0 ? 'var(--accent)' : 'var(--bg3)',
                border: '1px solid var(--accent)',
                transform: 'translateX(-3.5px)',
              }} />

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
                <div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 400, color: 'var(--text)' }}>{job.role}</h3>
                  <p style={{ color: 'var(--accent)', fontSize: '0.85rem', letterSpacing: '0.05em' }}>{job.company}</p>
                </div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text2)', letterSpacing: '0.1em', background: 'var(--bg3)', padding: '0.3rem 0.75rem', border: '1px solid var(--border)' }}>
                  {job.period}
                </span>
              </div>

              <ul style={{ listStyle: 'none', marginTop: '1rem' }}>
                {job.points.map(pt => (
                  <li key={pt} style={{ display: 'flex', gap: '0.75rem', color: 'var(--text2)', fontSize: '0.9rem', lineHeight: 1.8, marginBottom: '0.5rem' }}>
                    <span style={{ color: 'var(--accent)', flexShrink: 0, marginTop: '0.15rem' }}>—</span>
                    {pt}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}