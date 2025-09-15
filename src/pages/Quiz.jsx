import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

export default function Quiz() {
  const [quizzes, setQuizzes] = useState([])
  const [quizId, setQuizId] = useState(null)
  const [questions, setQuestions] = useState([])
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState({})
  const navigate = useNavigate()

  useEffect(() => {
    axios.get(import.meta.env.VITE_API_URL + '/api/quiz/list').then(r => {
      setQuizzes(r.data)
      if (r.data[0]) setQuizId(r.data[0].id)
    })
  }, [])

  useEffect(() => {
    if (!quizId) return
    axios.get(import.meta.env.VITE_API_URL + `/api/quiz/${quizId}/questions`).then(r => setQuestions(r.data))
  }, [quizId])

  function select(index) {
    setAnswers({ ...answers, [questions[current].id]: index })
  }

  async function submit() {
    const user = JSON.parse(localStorage.getItem('user') || 'null')
    if (!user) {
      alert('Please login')
      return
    }
    const payload = {
      userId: user.id,
      answers: Object.entries(answers).map(([questionId, selectedIndex]) => ({ questionId: Number(questionId), selectedIndex }))
    }
    const res = await axios.post(import.meta.env.VITE_API_URL + `/api/quiz/${quizId}/submit`, payload)
    navigate('/result', { state: { ...res.data, quizId } })
  }

  if (!questions.length) return <div>Loading quiz...</div>
  const q = questions[current]

  return (
    <div style={{ maxWidth: 720 }}>
      <h2>Quiz</h2>
      <select value={quizId || ''} onChange={e => setQuizId(Number(e.target.value))}>
        {quizzes.map(qz => <option key={qz.id} value={qz.id}>{qz.title}</option>)}
      </select>
      <div style={{ marginTop: 16 }}>
        <div>{current + 1} / {questions.length}</div>
        <h3>{q.questionText}</h3>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {q.options.map((opt, idx) => (
            <li key={idx}>
              <label>
                <input
                  type="radio"
                  name={`q-${q.id}`}
                  checked={answers[q.id] === idx}
                  onChange={() => select(idx)}
                />{' '}
                {opt}
              </label>
            </li>
          ))}
        </ul>
        <div style={{ display: 'flex', gap: 8 }}>
          <button disabled={current === 0} onClick={() => setCurrent(c => c - 1)}>Prev</button>
          <button disabled={current === questions.length - 1} onClick={() => setCurrent(c => c + 1)}>Next</button>
          <button onClick={submit}>Submit</button>
        </div>
      </div>
    </div>
  )
}


