import styles from './StepIndicator.module.css'

export default function StepIndicator({ steps, currentStep }) {
  return (
    <div className={styles.container}>
      {steps.map((s, i) => (
        <div key={s.id} className={`${styles.item} ${i === currentStep ? styles.active : ''} ${i < currentStep ? styles.done : ''}`}>
          <div className={styles.circle}>
            {i < currentStep ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            ) : (
              <span>{s.id}</span>
            )}
          </div>
          <span className={styles.label}>{s.title}</span>
          {i < steps.length - 1 && <div className={`${styles.line} ${i < currentStep ? styles.lineDone : ''}`} />}
        </div>
      ))}
    </div>
  )
}
