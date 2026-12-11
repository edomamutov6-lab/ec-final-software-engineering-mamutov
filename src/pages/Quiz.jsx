import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import Icon from '../components/Icon.jsx'
import { quizQuestions, quizResults } from '../data/quiz.js'

// Тест «Подходит ли тебе программирование?»: вопрос за вопросом, в конце — результат
function Quiz() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState([])

  const finished = step >= quizQuestions.length
  const score = answers.reduce((sum, points) => sum + points, 0)
  const max = quizQuestions.length * 2
  const result = quizResults.find((r) => score >= r.min)

  const choose = (points) => {
    setAnswers([...answers, points])
    setStep(step + 1)
  }

  const restart = () => {
    setAnswers([])
    setStep(0)
  }

  return (
    <>
      {/* &shy; — мягкий перенос: на телефоне длинное слово переносится с дефисом */}
      <PageHeader
        eyebrow="Тест"
        title={<>Подходит ли тебе програм&shy;мирование?</>}
        lead="7 вопросов, отвечай честно — правильных ответов нет."
      />
      <section className="section section--tight">
        <div className="container">
          <div className="quiz">
            <div className="quiz__progress" aria-hidden="true">
              <i style={{ width: `${(Math.min(step, quizQuestions.length) / quizQuestions.length) * 100}%` }}></i>
            </div>

            {!finished ? (
              <div className="quiz__card">
                <p className="quiz__count">
                  Вопрос {step + 1} из {quizQuestions.length}
                </p>
                <h2>{quizQuestions[step].q}</h2>
                <div className="quiz__answers">
                  {quizQuestions[step].answers.map((answer) => (
                    <button key={answer.text} type="button" className="quiz__answer" onClick={() => choose(answer.points)}>
                      {answer.text}
                    </button>
                  ))}
                </div>
                {step > 0 && (
                  <button
                    type="button"
                    className="link-btn"
                    onClick={() => {
                      setAnswers(answers.slice(0, -1))
                      setStep(step - 1)
                    }}
                  >
                    Назад
                  </button>
                )}
              </div>
            ) : (
              <div className="quiz__card quiz__result" aria-live="polite">
                <p className="quiz__count">
                  Твой результат: {score} из {max}
                </p>
                <h2>{result.title}</h2>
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
