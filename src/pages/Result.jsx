import { useLocation } from 'react-router-dom'

export default function Result() {
  const { state } = useLocation()
  if (!state) return <div>No result available.</div>
  const { score, total, pass, resultId } = state

  return (
    <div>
      <h2>Result</h2>
      <p>Score: {score} / {total}</p>
      <p>Status: {pass ? 'Pass' : 'Fail'}</p>
      {resultId && (
        <a href={(import.meta.env.VITE_API_URL || 'http://localhost:4000') + `/api/certificate/${resultId}/download`}>
          <button>Download Certificate (PDF)</button>
        </a>
      )}
    </div>
  )
}


