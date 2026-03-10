import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiMail, FiGithub, FiLinkedin, FiSend } from 'react-icons/fi'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import styles from './Contact.module.css'

const SOCIAL = [
  { icon: <FiMail size={20} />, label: 'Email', value: 'asoroginoffice@gmail.com', href: 'mailto:asoroginoffice@gmail.com' },
  { icon: <FiGithub size={20} />, label: 'GitHub', value: 'github.com/alonsorogin', href: 'https://github.com/ASorogin' },
  { icon: <FiLinkedin size={20} />, label: 'LinkedIn', value: 'linkedin.com/in/alonsorogin', href: 'https://www.linkedin.com/in/alon-sorogin-221051316' },
]

export default function Contact() {
  const [ref, visible] = useScrollAnimation()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('https://formspree.io/f/xojkekda', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setSent(true)
      } else {
        setError('Something went wrong. Please try again.')
      }
    } catch {
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className={`section ${styles.contact}`}>
      <div className="container">
        <motion.div
          ref={ref}
          className={styles.inner}
          initial={{ opacity: 0, y: 24 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className={styles.left}>
            <p className="section-eyebrow">Let's Talk</p>
            <h2 className="section-title">Get In Touch</h2>
            <p className={styles.sub}>
              Whether you have a project in mind, a job opportunity, or just want to say hi —
              my inbox is always open.
            </p>
            <div className={styles.socials}>
              {SOCIAL.map(s => (
                <a key={s.label} href={s.href} className={styles.social} target="_blank" rel="noreferrer">
                  <span className={styles.socialIcon}>{s.icon}</span>
                  <div>
                    <div className={styles.socialLabel}>{s.label}</div>
                    <div className={styles.socialValue}>{s.value}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className={styles.right}>
            {sent ? (
              <motion.div
                className={styles.sent}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <span className={styles.sentIcon}>✅</span>
                <h3>Message sent!</h3>
                <p>Thanks for reaching out. I'll get back to you soon.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.row}>
                  <div className={styles.field}>
                    <label htmlFor="name">Name</label>
                    <input
                      id="name" name="name" type="text"
                      placeholder="Your name"
                      value={form.name} onChange={handleChange} required
                    />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="email">Email</label>
                    <input
                      id="email" name="email" type="email"
                      placeholder="your@email.com"
                      value={form.email} onChange={handleChange} required
                    />
                  </div>
                </div>
                <div className={styles.field}>
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message" name="message"
                    placeholder="What's on your mind?"
                    rows={5}
                    value={form.message} onChange={handleChange} required
                  />
                </div>
                {error && <p className={styles.error}>{error}</p>}
                <button
                  type="submit"
                  className="btn-primary"
                  style={{ width: '100%', justifyContent: 'center' }}
                  disabled={loading}
                >
                  {loading ? 'Sending...' : <> Send Message <FiSend size={15} /> </>}
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}