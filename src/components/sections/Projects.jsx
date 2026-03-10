import { motion } from 'framer-motion'
import { FiExternalLink, FiGithub, FiClock } from 'react-icons/fi'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { projects } from '../../data/projects'
import styles from './Projects.module.css'

function ProjectCard({ project, index, featured }) {
  const [ref, visible] = useScrollAnimation()

  return (
    <motion.div
      ref={ref}
      className={`${styles.card} ${featured ? styles.featured : ''} ${project.comingSoon ? styles.soon : ''}`}
      initial={{ opacity: 0, y: 32 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      {/* Image / placeholder */}
      <div className={styles.imageWrap} style={{ '--project-color': project.color }}>
        {project.image ? (
          <img src={project.image} alt={project.title} className={styles.image} />
        ) : (
          <div className={styles.placeholder}>
            <span className={styles.placeholderIcon}>
              {project.comingSoon ? '🔜' : '🗺️'}
            </span>
            {project.comingSoon && (
              <span className={styles.comingSoonLabel}>
                <FiClock size={12} /> Coming Soon
              </span>
            )}
          </div>
        )}
        {featured && <span className={styles.featuredBadge}>Featured Project</span>}
      </div>

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.meta}>
          <span className={styles.subtitle}>{project.subtitle}</span>
        </div>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.desc}>{project.description}</p>

        <div className={styles.tags}>
          {project.tags.map(tag => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>

        {!project.comingSoon && (
          <div className={styles.links}>
            {project.links.live && (
              <a href={project.links.live} target="_blank" rel="noreferrer" className={styles.link}>
                <FiExternalLink size={15} /> Live Demo
              </a>
            )}
            {project.links.github && (
              <a href={project.links.github} target="_blank" rel="noreferrer" className={`${styles.link} ${styles.linkGhost}`}>
                <FiGithub size={15} /> Code
              </a>
            )}
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const [ref, visible] = useScrollAnimation()
  const featured = projects.filter(p => p.featured)
  const rest = projects.filter(p => !p.featured)

  return (
    <section id="projects" className={`section ${styles.projects}`}>
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-eyebrow">Work</p>
          <h2 className="section-title" style={{ marginBottom: 56 }}>Projects</h2>
        </motion.div>

        {/* Featured */}
        {featured.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} featured />
        ))}

        {/* Grid */}
        <div className={styles.grid}>
          {rest.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
