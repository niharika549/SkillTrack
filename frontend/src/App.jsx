
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './Home'
import Auth from './Auth'
import Dashboard from './Dashboard'
import Roadmap from './Roadmap'
import Lesson from './Lesson'
import Quiz from './Quiz'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Home Page */}
        <Route path="/" element={<Home />} />

        {/* Authentication */}
        <Route path="/login" element={<Auth mode="login" />} />
        <Route path="/register" element={<Auth mode="register" />} />

        {/* Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Course Roadmap */}
        <Route path="/roadmap/:courseId" element={<Roadmap />} />

        {/* Topic Lesson */}
        <Route
          path="/lesson/:courseId/:topicId"
          element={<Lesson />}
        />

        {/* Topic Quiz */}
        <Route
          path="/quiz/:courseId/:topicId"
          element={<Quiz />}
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
