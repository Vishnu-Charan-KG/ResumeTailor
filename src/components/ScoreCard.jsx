import React from 'react'
import styles from './ScoreCard.module.css'

export default function ScoreCard({ data }) {
  const { overall, breakdown = [], matching = [], missing = [], note } = data

  const scoreColor = (s) =>
    s >= 75 ? 'var(--success)' : s >= 55 ? 'var(--warning)' : 'var(--danger)'

  return (
    <div className={styles.card}>
      <div className={styles.top}>
        <div className={styles.bigScore} style={{ color: scoreColor(overall) }}>
          {overall}%
        </div>
        <div className={styles.bigLabel}>overall match</div>
      </div>

      <div className={styles.bars}>
        {breakdown.map((b) => (
          <div key={b.label} className={styles.barRow}>
            <span className={styles.barLabel}>{b.label}</span>
            <div className={styles.barTrack}>
              <div
                className={styles.barFill}
                style={{ width: `${b.score}%`, background: scoreColor(b.score) }}
              />
            </div>
            <span className={styles.barNum}>{b.score}%</span>
          </div>
        ))}
      </div>

      <div className={styles.section}>
        <div className={styles.sectionLabel}>Matching skills</div>
        <div className={styles.chips}>
          {matching.length ? matching.map((s) => (
            <span key={s} className={`${styles.chip} ${styles.match}`}>{s}</span>
          )) : <span className={styles.empty}>None detected</span>}
        </div>
      </div>

      <div className={styles.section}>
        <div className={styles.sectionLabel}>Gaps to address</div>
        <div className={styles.chips}>
          {missing.length ? missing.map((s) => (
            <span key={s} className={`${styles.chip} ${styles.miss}`}>{s}</span>
          )) : <span className={styles.empty}>None detected</span>}
        </div>
      </div>

      {note && <p className={styles.note}>{note}</p>}
    </div>
  )
}
