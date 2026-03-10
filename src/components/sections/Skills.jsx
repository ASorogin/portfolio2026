import { motion } from 'framer-motion'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { skillGroups } from '../../data/skills'
import styles from './Skills.module.css'

export default function Skills() {
  const [ref, visible] = useScrollAnimation()

  return (
    <section id="skills" className={`section ${styles.skills}`}>
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-eyebrow">Tech</p>
          <h2 className="section-title" style={{ marginBottom: 56 }}>Skills & Tools</h2>
        </motion.div>

        <div className={styles.grid}>
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.category}
              className={styles.card}
              initial={{ opacity: 0, y: 24 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div className={styles.cardHeader}>
                <span className={styles.icon}>{group.icon}</span>
                <span className={styles.category}>{group.category}</span>
              </div>
              <div className={styles.pills}>
                {group.skills.map((skill, j) => (
                  <motion.span
                    key={skill}
                    className={styles.pill}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={visible ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: 0.1 + i * 0.06 + j * 0.03 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
