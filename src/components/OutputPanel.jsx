import React, { useState } from 'react'
import styles from './OutputPanel.module.css'

export default function OutputPanel({ resumeText, coverText }) {
  const [active, setActive] = useState('resume')
  const [copied, setCopied] = useState(false)

  const text = active === 'resume' ? resumeText : coverText

  const handleCopy = () => {
    if (!text) return
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  const handleDownload = () => {
    if (!text) return
    const filename = active === 'resume' ? 'tailored-resume.txt' : 'cover-letter.txt'
    const blob = new Blob([text], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${active === 'resume' ? styles.activeTab : ''}`}
            onClick={() => setActive('resume')}
          >
            Tailored resume
          </button>
          <button
            className={`${styles.tab} ${active === 'cover' ? styles.activeTab : ''}`}
            onClick={() => setActive('cover')}
          >
            Cover letter
          </button>
        </div>
        {text && (
          <div className={styles.actions}>
            <button className={styles.actionBtn} onClick={handleCopy}>
              {copied ? '✓ Copied' : 'Copy'}
            </button>
            <button className={styles.actionBtn} onClick={handleDownload}>
              Download
            </button>
          </div>
        )}
      </div>

      <div className={`${styles.output} ${!text ? styles.empty : ''}`}>
        {text
          ? text
          : active === 'resume'
          ? 'Your tailored resume will appear here.'
          : 'Your cover letter will appear here.'}
      </div>
    </div>
  )
}
