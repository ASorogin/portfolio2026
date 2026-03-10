import { motion } from 'framer-motion'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import styles from './About.module.css'

const stats = [
  { value: '2+', label: 'Years at Dell', icon: '⚡' },
  { value: '3+', label: 'Projects Shipped', icon: '🚀' },
  { value: 'MERN', label: 'Full Stack', icon: '🛠️' },
  { value: 'IDF', label: 'Leadership Experience', icon: '🎖️' },
]

export default function About() {
  const [ref, visible] = useScrollAnimation()

  return (
    <section id="about" className={`section ${styles.about}`}>
      <div className="container">
        <div className={styles.inner} ref={ref}>
          {/* Left */}
          <motion.div
            className={styles.left}
            initial={{ opacity: 0, x: -40 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="section-eyebrow">About Me</p>
            <h2 className="section-title">
              Developer who ships.<br />
              Engineer who fixes.
            </h2>
            <p className={styles.body}>
              I'm a full-stack developer and field engineer based in Israel,
              currently working at <strong>Dell Technologies</strong> where I deploy
              and troubleshoot enterprise infrastructure across the full Dell portfolio -
              on-site at customer data centers in production environments.
            </p>
            <p className={styles.body}>
              Alongside my work at Dell, I built <strong>PopMap</strong> - an
              event-mapping SaaS platform - independently from idea to deployed MVP,
              using modern AI-assisted development workflows to move fast and build well.
            </p>
            <p className={styles.body}>
              I bring a rare combination of <strong>product thinking</strong> and
              <strong> infrastructure knowledge</strong>, which means I can build
              full-stack products while understanding what happens at the hardware level.
            </p>
            <div className={styles.langs}>
              <span className={styles.langTag}>🇮🇱 Hebrew - Native</span>
              <span className={styles.langTag}>🇺🇸 English - Fluent</span>
            </div>
          </motion.div>

          {/* Right: stats */}
          <motion.div
            className={styles.right}
            initial={{ opacity: 0, x: 40 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className={styles.statsGrid}>
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className={styles.statCard}
                  initial={{ opacity: 0, y: 20 }}
                  animate={visible ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
                >
                  <span className={styles.statIcon}>{stat.icon}</span>
                  <span className={styles.statValue}>{stat.value}</span>
                  <span className={styles.statLabel}>{stat.label}</span>
                </motion.div>
              ))}
            </div>

            <div className={styles.highlight}>
              <div className={styles.highlightBar} />
              <p>
                "I bridge the gap between building products and understanding infrastructure —
                because I do both every day."
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
