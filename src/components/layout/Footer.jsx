import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.copy}>
          © {new Date().getFullYear()} <span>Alon Sorogin</span> · Built with React + Vite
        </p>
        <div className={styles.links}>
          <a href="mailto:asoroginoffice@gmail.com" aria-label="Email">
            <FiMail size={18} />
          </a>
          <a href="https://github.com/ASorogin" target="_blank" rel="noreferrer" aria-label="GitHub">
            <FiGithub size={18} />
          </a>
          <a href="https://www.linkedin.com/in/alon-sorogin-221051316" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <FiLinkedin size={18} />
          </a>
        </div>
      </div>
    </footer>
  )
}
