import { Routes, Route, Link, Navigate } from 'react-router-dom'
import './App.css'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Quiz from './pages/Quiz.jsx'
import Result from './pages/Result.jsx'

function App() {
  return (
    <div className="container">
      <nav style={{ display: 'flex', gap: 12, padding: 12 }}>
        <Link to="/">Quiz</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Quiz />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/result" element={<Result />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}

export default App
