import React, { useState } from 'react'
import ScoreCard from './components/ScoreCard'
import OutputPanel from './components/OutputPanel'
import { scoreResume, tailorResume, writeCoverLetter } from './api'
import styles from './App.module.css'

const STEPS = [
  { key: 'score', label: 'Scoring match...' },
  { key: 'resume', label: 'Tailoring resume...' },
  { key: 'cover', label: 'Writing cover letter...' },
]

export default function App() {
  const [resume, setResume] = useState('')
  const [jd, setJd] = useState('')
  const [loading, setLoading] = useState(false)
  const [currentStep, setCurrentStep] = useState(null)
  const [error, setError] = useState('')
  const [scoreData, setScoreData] = useState(null)
  const [resumeText, setResumeText] = useState('')
  const [coverText, setCoverText] = useState('')
  const [done, setDone] = useState(false)

  const hasResults = scoreData || resumeText || coverText

  const handleGenerate = async () => {
    if (!resume.trim() || !jd.trim()) {
      setError('Please paste both your resume and the job description.')
      return
    }
    setError('')
    setLoading(true)
    setDone(false)
    setScoreData(null)
    setResumeText('')
    setCoverText('')

    try {
      setCurrentStep('score')
      const rawScore = await scoreResume(resume, jd)
      const parsed = JSON.parse(rawScore.replace(/```json|```/g, '').trim())
      setScoreData(parsed)

      setCurrentStep('resume')
      const tailored = await tailorResume(resume, jd)
      setResumeText(tailored)

      setCurrentStep('cover')
      const cover = await writeCoverLetter(resume, jd)
      setCoverText(cover)

      setDone(true)
    } catch (err) {
      setError(err.message || 'Something went wrong. Check your API key and try again.')
    } finally {
      setLoading(false)
      setCurrentStep(null)
    }
  }

  const handleReset = () => {
    setResume('')
    setJd('')
    setScoreData(null)
    setResumeText('')
    setCoverText('')
    setDone(false)
    setError('')
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div>
            <h1 className={styles.logo}>Resume Tailor</h1>
            <p className={styles.tagline}>ATS-optimized resume + cover letter in one click</p>
          </div>
          {hasResults && (
            <button className={styles.resetBtn} onClick={handleReset}>
              Start over
            </button>
          )}
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.inputGrid}>
          <div className={styles.field}>
            <label className={styles.label}>
              Your resume
              <span className={styles.charCount}>{resume.length} chars</span>
            </label>
            <textarea
              className={styles.textarea}
              rows={16}
              placeholder="Paste your full resume text here — name, summary, skills, experience, projects, education..."
              value={resume}
              onChange={(e) => setResume(e.target.value)}
              disabled={loading}
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>
              Job description
              <span className={styles.charCount}>{jd.length} chars</span>
            </label>
            <textarea
              className={styles.textarea}
              rows={16}
              placeholder="Paste the full job posting here — responsibilities, requirements, preferred qualifications..."
              value={jd}
              onChange={(e) => setJd(e.target.value)}
              disabled={loading}
            />
          </div>
        </div>

        {error && <div className={styles.error}>{error}</div>}

        <button
          className={styles.generateBtn}
          onClick={handleGenerate}
          disabled={loading || !resume.trim() || !jd.trim()}
        >
          {loading ? (
            <>
              <span className={styles.spinner} />
              {STEPS.find(s => s.key === currentStep)?.label || 'Working...'}
            </>
          ) : done ? 'Regenerate' : 'Generate tailored resume + cover letter'}
        </button>

        {loading && (
          <div className={styles.stepTrack}>
            {STEPS.map((s) => (
              <div
                key={s.key}
                className={`${styles.step} ${currentStep === s.key ? styles.stepActive : ''} ${
                  STEPS.indexOf(STEPS.find(x => x.key === currentStep)) > STEPS.indexOf(s) ? styles.stepDone : ''
                }`}
              >
                <span className={styles.stepDot} />
                {s.label}
              </div>
            ))}
          </div>
        )}

        {scoreData && (
          <div className={styles.results}>
            <ScoreCard data={scoreData} />
            <OutputPanel resumeText={resumeText} coverText={coverText} />
          </div>
        )}
      </main>
    </div>
  )
}
