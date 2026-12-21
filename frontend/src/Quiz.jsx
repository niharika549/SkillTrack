const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api/auth'
import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { quizData, defaultQuestions } from './quizData'
import './Quiz.css'

function Quiz() {
  const { courseId, topicId } = useParams()
  const navigate = useNavigate()

  const courseName = decodeURIComponent(courseId || '')
  const topicName = decodeURIComponent(topicId || '')

  // Get questions for the selected course and topic
  const questions =
    quizData[courseName]?.[topicName] || defaultQuestions

  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState('')

  // Calculate quiz score
  const score = questions.filter(
    (question, index) => selected[index] === question.answer
  ).length

  // Handle next question and quiz completion
  const handleNext = async () => {
    if (current < questions.length - 1) {
      setCurrent(current + 1)
      return
    }

    setSaving(true)
    setSaveError('')

    // Save completed topic in localStorage
    const storageKey = 'skilltrack_completed_topics'
    const topicKey = `${courseName}::${topicName}`

    let completedTopics = []

    try {
      const savedTopics = JSON.parse(
        localStorage.getItem(storageKey) || '[]'
      )

      completedTopics = Array.isArray(savedTopics)
        ? savedTopics
        : []
    } catch {
      completedTopics = []
    }

    if (!completedTopics.includes(topicKey)) {
      completedTopics.push(topicKey)
    }

    localStorage.setItem(
      storageKey,
      JSON.stringify(completedTopics)
    )

    // Save progress to Django
    const token = localStorage.getItem('accessToken')

    if (token) {
      try {
        const response = await fetch(
          `${API_URL}/progress/`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
              course: courseName,
              topic: topicName,
              completed: true
            })
          }
        )

        if (!response.ok) {
          const errorData = await response.text()
          throw new Error(errorData || 'Could not save progress')
        }
      } catch (error) {
        console.error('Progress saving error:', error)
        setSaveError(
          'Progress could not be synced to your account. Please try again.'
        )
      }
    } else {
      setSaveError(
        'Please log in to sync your progress across devices.'
      )
    }

    setSaving(false)
    setSubmitted(true)
  }

  const question = questions[current]

  return (
    <div className="quiz-page">

      {/* Header */}
      <header className="quiz-header">
        <button onClick={() => navigate(-1)}>
          ← Back
        </button>

        <h2>SkillTrack.</h2>

        <span>{courseName}</span>
      </header>

      <main className="quiz-container">

        {!submitted ? (
          <>
            <p className="quiz-label">TOPIC QUIZ</p>

            <h1>{topicName}</h1>

            {/* Progress */}
            <div className="quiz-progress">
              Question {current + 1} of {questions.length}

              <div className="quiz-progress-track">
                <div
                  style={{
                    width: `${
                      ((current + 1) / questions.length) * 100
                    }%`
                  }}
                />
              </div>
            </div>

            {/* Question */}
            <section className="question-card">

              <h3 style={{ whiteSpace: 'pre-line' }}>
                {question.question}
              </h3>

              {/* Options */}
              <div className="quiz-options">
                {question.options.map((option, index) => (
                  <button
                    key={index}
                    className={
                      selected[current] === index
                        ? 'quiz-option selected'
                        : 'quiz-option'
                    }
                    onClick={() =>
                      setSelected({
                        ...selected,
                        [current]: index
                      })
                    }
                  >
                    {option}
                  </button>
                ))}
              </div>

              {/* Explanation */}
              {selected[current] !== undefined && (
                <div className="quiz-explanation">
                  {selected[current] === question.answer
                    ? 'Correct! '
                    : 'Not quite. '}

                  {question.explanation}
                </div>
              )}

              {/* Next button */}
              <button
                className="next-question"
                disabled={
                  selected[current] === undefined || saving
                }
                onClick={handleNext}
              >
                {saving
                  ? 'Saving progress...'
                  : current === questions.length - 1
                    ? 'Finish Quiz'
                    : 'Next Question →'}
              </button>

              {saveError && (
                <p style={{ color: 'red' }}>
                  {saveError}
                </p>
              )}

            </section>
          </>
        ) : (

          /* Quiz Result */
          <section className="quiz-result">

            <p className="quiz-label">
              QUIZ COMPLETED
            </p>

            <h1>Your Results 🎉</h1>

            <h2>
              {score} / {questions.length}
            </h2>

            <p>
              You scored {
                Math.round((score / questions.length) * 100)
              }%
            </p>

            <h3>
              ✓ Topic marked as completed!
            </h3>

            {saveError && (
              <p style={{ color: 'red' }}>
                {saveError}
              </p>
            )}

            {!saveError && (
              <p>Progress saved successfully!</p>
            )}

            {/* Answer Review */}
            <div className="result-details">

              {questions.map((q, index) => (
                <div key={index}>

                  <strong>
                    Q{index + 1}. {q.question}
                  </strong>

                  <p>
                    Your answer:{' '}
                    {q.options[selected[index]]}
                  </p>

                  <p>
                    Correct answer:{' '}
                    {q.options[q.answer]}
                  </p>

                  <small>
                    {q.explanation}
                  </small>

                </div>
              ))}

            </div>

            {/* Return to Roadmap */}
            <button
              className="next-question"
              onClick={() =>
                navigate(
                  `/roadmap/${encodeURIComponent(courseName)}`
                )
              }
            >
              Back to Roadmap
            </button>

          </section>
        )}

      </main>
    </div>
  )
}

export default Quiz
