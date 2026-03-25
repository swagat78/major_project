import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import styles from './Navbar.module.css'

export default function Navbar() {
  return (
    <motion.nav
      className={styles.navbar}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={styles.logo}>
        <div className={styles.logoIcon}>
          <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" width="32" height="32">
            <circle cx="18" cy="18" r="17" stroke="url(#g1)" strokeWidth="3" opacity="0.4"/>
            <path d="M10 18c0-4.4 3.6-8 8-8s8 3.6 8 8" stroke="url(#g2)" strokeWidth="3" strokeLinecap="round">
              <animate attributeName="stroke-dasharray" from="0, 50" to="50, 0" dur="2s" repeatCount="indefinite" />
            </path>
            <circle cx="18" cy="22" r="5" fill="url(#g1)">
              <animate attributeName="opacity" values="0.5;1;0.5" dur="3s" repeatCount="indefinite" />
            </circle>
            <defs>
              <linearGradient id="g1" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                <stop stopColor="#00d2ff"/><stop offset="1" stopColor="#3a7bd5"/>
              </linearGradient>
              <linearGradient id="g2" x1="0" y1="0" x2="36" y2="0" gradientUnits="userSpaceOnUse">
                <stop stopColor="#00d2ff"/><stop offset="1" stopColor="#3a7bd5"/>
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div>
          <span className={styles.logoText}>Stroke</span>
          <span className={styles.logoAccent}>Detection</span>
        </div>
      </div>

      <div className={styles.navLinks}>
        <NavLink to="/" end className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
          Predict
        </NavLink>
        <NavLink to="/analysis" className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 3v18h18M7 16l4-4 4 4 6-6"/></svg>
          Analysis
        </NavLink>
      </div>

      <div className={styles.badge}>
        <span className={styles.dot} />
        AI Model Active
      </div>
    </motion.nav>
  )
}
