import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { FiArrowDown, FiDownload } from 'react-icons/fi'
import styles from './Hero.module.css'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
})

function Spotlight() {
  const spotRef = useRef(null)

  useEffect(() => {
    const hero = spotRef.current?.closest('section')
    if (!hero) return

    const move = (e) => {
      const rect = hero.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      if (spotRef.current) {
        spotRef.current.style.setProperty('--x', `${x}px`)
        spotRef.current.style.setProperty('--y', `${y}px`)
        spotRef.current.style.opacity = '1'
      }
    }

    const leave = () => {
      if (spotRef.current) spotRef.current.style.opacity = '0'
    }

    hero.addEventListener('mousemove', move)
    hero.addEventListener('mouseleave', leave)
    return () => {
      hero.removeEventListener('mousemove', move)
      hero.removeEventListener('mouseleave', leave)
    }
  }, [])

  return <div ref={spotRef} className={styles.spotlight} />
}

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      {/* Spotlight */}
      <Spotlight />

      {/* Morphing blob */}
      <div className={styles.blob1} />
      <div className={styles.blob2} />

      {/* Ambient background */}
      <div className={styles.ambientBlue} />
      <div className={styles.ambientGreen} />
      <div className={styles.grid} />

      <div className={`container ${styles.inner}`}>
        {/* Left: Text */}
        <div className={styles.content}>
          <motion.div {...fadeUp(0.1)} className={styles.badge}>
            <span className={styles.badgeDot} />
            Available for opportunities
          </motion.div>

          <motion.h1 {...fadeUp(0.2)} className={styles.heading}>
            Full-Stack
            <br />
            <span className={styles.accent}>Developer</span>
            <br />
            & Field Engineer
          </motion.h1>

          <motion.p {...fadeUp(0.35)} className={styles.sub}>
            I build products from idea to deployment — and keep enterprise
            infrastructure running in the field at Dell Technologies.
          </motion.p>

          <motion.div {...fadeUp(0.45)} className={styles.ctas}>
            <a href="#projects" className="btn-primary">
              View My Work <FiArrowDown size={15} />
            </a>
            <a href="public/alon_sorogin_cv.docx.pdf" download className="btn-outline">
              Download CV <FiDownload size={15} />
            </a>
          </motion.div>

          <motion.div {...fadeUp(0.55)} className={styles.stats}>
            {[
              { value: '2+', label: 'Years at Dell' },
              { value: '3+', label: 'Projects Shipped' },
              { value: 'Full', label: 'Stack' },
            ].map(stat => (
              <div key={stat.label} className={styles.stat}>
                <span className={styles.statValue}>{stat.value}</span>
                <span className={styles.statLabel}>{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: Photo */}
        <motion.div
          className={styles.photoWrap}
          initial={{ opacity: 0, scale: 0.9, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className={styles.photoFrame}>
            <img
              src="/headshot.jpg"
              alt="Alon Sorogin"
              className={styles.photo}
            />
            <motion.div
              className={`${styles.floatingCard} ${styles.cardDell}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className={styles.cardIcon}>⚡</span>
              <div>
                <div className={styles.cardTitle}>Dell Technologies</div>
                <div className={styles.cardSub}>Field Engineer</div>
              </div>
            </motion.div>

            <motion.div
              className={`${styles.floatingCard} ${styles.cardMap}`}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className={styles.cardIcon}>🗺️</span>
              <div>
                <div className={styles.cardTitle}>PopMap</div>
                <div className={styles.cardSub}>Founder & Full-Stack</div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        className={styles.scrollCue}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <FiArrowDown size={20} />
        </motion.div>
      </motion.a>
    </section>
  )
}