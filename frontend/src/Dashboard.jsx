
import { useNavigate } from 'react-router-dom'
import './Dashboard.css'

const courses = [
  { name: 'Python', category: 'Programming', icon: '🐍', level: 'Beginner to Advanced', lessons: 30, color: 'purple' },
  { name: 'SQL', category: 'Database', icon: '🗄️', level: 'Beginner to Advanced', lessons: 25, color: 'blue' },
  { name: 'Java', category: 'Programming', icon: '☕', level: 'Beginner to Advanced', lessons: 30, color: 'orange' },
  { name: 'C Programming', category: 'Programming', icon: '💻', level: 'Beginner to Advanced', lessons: 25, color: 'green' },
  { name: 'C++', category: 'Programming', icon: '⚙️', level: 'Beginner to Advanced', lessons: 25, color: 'pink' },
  { name: 'JavaScript', category: 'Web Development', icon: '🟨', level: 'Beginner to Advanced', lessons: 30, color: 'yellow' },
  { name: 'HTML & CSS', category: 'Web Development', icon: '🎨', level: 'Beginner to Advanced', lessons: 25, color: 'blue' },
  { name: 'React', category: 'Web Development', icon: '⚛️', level: 'Beginner to Advanced', lessons: 25, color: 'purple' },
  { name: 'Django', category: 'Backend Development', icon: '🌿', level: 'Beginner to Advanced', lessons: 20, color: 'green' },
  { name: 'Data Structures & Algorithms', category: 'Computer Science', icon: '🧩', level: 'Beginner to Advanced', lessons: 35, color: 'orange' },
  { name: 'Power BI', category: 'Data Analytics', icon: '📊', level: 'Beginner to Advanced', lessons: 20, color: 'yellow' },
  { name: 'Data Science & ML', category: 'Data Science', icon: '🤖', level: 'Beginner to Advanced', lessons: 35, color: 'pink' },
  { name: 'Data Engineering', category: 'Data Engineering', icon: '🔧', level: 'Beginner to Advanced', lessons: 25, color: 'blue' },
  { name: 'Cloud Computing', category: 'Cloud', icon: '☁️', level: 'Beginner to Advanced', lessons: 25, color: 'purple' },
  { name: 'System Design', category: 'Software Engineering', icon: '🏗️', level: 'Beginner to Advanced', lessons: 20, color: 'green' }
]

function Dashboard() {
  const navigate = useNavigate()

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <div className="dashboard-logo">
          <span>S</span> SkillTrack<span className="logo-dot">.</span>
        </div>

        <p className="sidebar-label">MENU</p>

        <button className="sidebar-link active">
          🏠 Dashboard
        </button>

        <button
          className="sidebar-link"
          onClick={() => document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' })}
        >
          📚 My Learning
        </button>

        <button
          className="sidebar-link"
          onClick={() => navigate('/')}
        >
          🌐 Home
        </button>

        <div className="sidebar-bottom">
          <p>Keep learning, keep growing! ✨</p>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <p className="section-label">YOUR LEARNING SPACE</p>
            <h1>Welcome to SkillTrack! 👋</h1>
            <p>Choose a skill and start your learning journey.</p>
          </div>

          <div className="profile-avatar">S</div>
        </header>

        <section className="welcome-banner">
          <div>
            <span>YOUR NEXT CHAPTER STARTS HERE</span>
            <h2>Learn something new today.</h2>
            <p>Explore skills, practise every topic and track your progress.</p>

            <button
              onClick={() => document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Explore Learning Paths →
            </button>
          </div>

          <div className="banner-illustration">🚀</div>
        </section>

        <section id="courses" className="courses-section">
          <div className="courses-heading">
            <div>
              <p className="section-label">EXPLORE AND LEARN</p>
              <h2>Learning Paths</h2>
              <p>Choose what you want to learn.</p>
            </div>

            <span className="course-count">15 Learning Paths</span>
          </div>

          <div className="course-grid">
            {courses.map((course) => (
              <article className="course-card" key={course.name}>
                <div className={`course-icon ${course.color}`}>
                  {course.icon}
                </div>

                <span className="course-category">
                  {course.category}
                </span>

                <h3>{course.name}</h3>
                <p>{course.level}</p>

                <div className="course-footer">
                  <span>📖 {course.lessons} planned lessons</span>

                  <button
                    onClick={() =>
                      navigate(`/roadmap/${encodeURIComponent(course.name)}`)
                    }
                  >
                    Start Learning →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

export default Dashboard
