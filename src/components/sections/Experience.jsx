import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { experience } from '../../data/experience'
import styles from './Experience.module.css'

export default function Experience() {
  const [ref, visible] = useScrollAnimation()
  const [expanded, setExpanded] = useState('dell')

  return (
    <section id="experience" className={`section ${styles.experience}`}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          ref={ref}
        >
          <p className="section-eyebrow">Career</p>
          <h2 className="section-title" style={{ marginBottom: 56 }}>Experience</h2>
        </motion.div>

        <div className={styles.timeline}>
          {experience.map((item, i) => (
            <motion.div
              key={item.id}
              className={`${styles.item} ${expanded === item.id ? styles.active : ''}`}
              initial={{ opacity: 0, x: -30 }}
              animate={visible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
            >
              {/* Timeline line */}
              <div className={styles.line}>
                <div className={styles.dot} style={{ background: item.color }} />
                {i < experience.length - 1 && <div className={styles.connector} />}
              </div>

              {/* Card */}
              <div
                className={styles.card}
                onClick={() => setExpanded(expanded === item.id ? null : item.id)}
              >
                <div className={styles.cardHeader}>
                  <div className={styles.cardLeft}>
                    <div className={styles.iconWrap} style={{ background: `${item.color}15`, border: `1.5px solid ${item.color}30` }}>
                      <span className={styles.icon}>{item.icon}</span>
                    </div>
                    <div>
                      <div className={styles.role}>{item.role}</div>
                      <div className={styles.company} style={{ color: item.color }}>{item.company}</div>
                    </div>
                  </div>
                  <div className={styles.cardRight}>
                    <span className={styles.period}>{item.period}</span>
                    <span className={styles.type}>{item.type}</span>
                    <motion.div
                      animate={{ rotate: expanded === item.id ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className={styles.chevron}
                    >
                      ↓
                    </motion.div>
                  </div>
                </div>

                <AnimatePresence>
                  {expanded === item.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className={styles.cardBody}
                    >
                      <p className={styles.desc}>{item.description}</p>
                      <ul className={styles.highlights}>
                        {item.highlights.map((h, j) => (
                          <li key={j} className={styles.highlight}>
                            <span className={styles.bullet} style={{ background: item.color }} />
                            {h}
                          </li>
                        ))}
                      </ul>
                      <div className={styles.tags}>
                        {item.tags.map(tag => (
                          <span key={tag} className="tag">{tag}</span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
