import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import Icon from '../components/Icon.jsx'
import { quizQuestions, quizResults } from '../data/quiz.js'

// Тест «Подходит ли тебе программирование?»: вопрос за вопросом, в конце — результат
function Quiz() {
  const [answers, setAnswers] = useState([])
  const headingRef = useRef(null)
  const focusHeading = useRef(false)

  const step = answers.length
  const finished = step === quizQuestions.length
  const score = answers.reduce((sum, points) => sum + points, 0)
  const max = quizQuestions.reduce((sum, question) => sum + Math.max(...question.answers.map((answer) => answer.points)), 0)
  const result = quizResults.find((entry) => score >= entry.min)

  useEffect(() => {
    if (!focusHeading.current) return
    focusHeading.current = false
    headingRef.current?.focus()
  }, [step])

  const advance = (points) => {
    focusHeading.current = true
    setAnswers([...answers, points])
  }

  const goBack = () => {
    focusHeading.current = true
    setAnswers(answers.slice(0, -1))
  }

  const restart = () => {
    focusHeading.current = true
    setAnswers([])
  }

  return (
    <>
      {/* &shy; — мягкий перенос: на телефоне длинное слово переносится с дефисом */}
      <PageHeader
        eyebrow="Тест"
        title={<>Подходит ли тебе програм&shy;мирование?</>}
        lead={`${quizQuestions.length} вопросов. Отвечай честно — правильных ответов нет.`}
      />
      <section className="section section--tight">
        <div className="container">
          <div className="quiz">
            <div
              className="quiz__progress"
              role="progressbar"
              aria-label="Отвечено на вопросы"
              aria-valuemin={0}
              aria-valuemax={quizQuestions.length}
              aria-valuenow={step}
            >
              <i style={{ width: `${(step / quizQuestions.length) * 100}%` }}></i>
            </div>

            {!finished ? (
              <div className="quiz__card">
                <p className="quiz__count">
                  Вопрос {step + 1} из {quizQuestions.length}
                </p>
                <h2 ref={headingRef} tabIndex={-1}>{quizQuestions[step].q}</h2>
                <div className="quiz__answers">
                  {quizQuestions[step].answers.map((answer) => (
                    <button key={answer.text} type="button" className="quiz__answer" onClick={() => advance(answer.points)}>
                      {answer.text}
                    </button>
                  ))}
                </div>
                {step > 0 && (
                  <button
                    type="button"
                    className="link-btn"
                    onClick={goBack}
                  >
                    Назад
                  </button>
                )}
              </div>
            ) : (
              <div className="quiz__card quiz__result">
                <p className="quiz__count" id="quiz-score">
                  Твой результат: {score} из {max}
                </p>
                <h2 ref={headingRef} tabIndex={-1} aria-describedby="quiz-score">{result.title}</h2>
                <p>{result.text}</p>
                <div className="quiz__actions">
                  <Link className="btn btn--primary" to="/admission#apply">
                    Подать заявку <Icon name="arrow" />
                  </Link>
                  <Link className="btn btn--secondary" to="/curriculum">
                    Посмотреть программу
                  </Link>
                  <button type="button" className="link-btn" onClick={restart}>
                    Пройти ещё раз
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

export default Quiz
