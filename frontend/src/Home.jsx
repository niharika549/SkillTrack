
import './App.css'

function Home() {
  return (
    <div className="app">
      <nav className="navbar">
        <a href="#" className="logo">
          <span className="logo-icon">S</span>
          SkillTrack<span className="logo-dot">.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="/dashboard">Dashboard</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-actions">
          <a href="/login" className="login-btn">Log in</a>
          <a href="/register" className="signup-btn">Get Started ↗</a>
        </div>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="announcement">
              <span>✦</span> YOUR LEARNING JOURNEY STARTS HERE
            </div>

            <h1>
              Learn new skills.<br />
              <span>Build your future.</span>
            </h1>

            <p className="hero-description">
              Your personal space to learn, practice and grow.
              Follow structured roadmaps, take interactive quizzes
              and track your progress at every step.
            </p>

            <div className="hero-actions">
              <a href="/dashboard" className="primary-btn">
                Explore Learning Paths <span>→</span>
              </a>
              <a href="#about" className="secondary-btn">
                Discover more
              </a>
            </div>

            <div className="hero-stats">
              <div><strong>15</strong><span>Learning paths</span></div>
              <div className="stat-divider"></div>
              <div><strong>100%</strong><span>Self-paced</span></div>
              <div className="stat-divider"></div>
              <div><strong>∞</strong><span>Room to grow</span></div>
            </div>
          </div>

          <div className="hero-art">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
            <div className="hero-center">
              <span>🎯</span>
              <strong>Your goals.</strong>
              <small>Your pace. Your progress.</small>
            </div>
            <div className="float-card card-top">✨ Learn something new</div>
            <div className="float-card card-bottom">🚀 Keep moving forward</div>
            <div className="float-icon icon-one">💡</div>
            <div className="float-icon icon-two">📚</div>
            <div className="float-icon icon-three">🏆</div>
          </div>
        </section>

        <section className="about-section" id="about">
          <span className="section-label">LEARN DIFFERENTLY</span>
          <h2>Small steps. Real progress.</h2>
          <p>
            Learn one topic at a time, complete an instant quiz,
            understand your mistakes and unlock your next challenge.
          </p>
          <a href="/dashboard" className="primary-btn">
            Start your journey →
          </a>
        </section>
      </main>

      <footer>
        <a href="#" className="logo">
          <span className="logo-icon">S</span>
          SkillTrack<span className="logo-dot">.</span>
        </a>
        <p>Learn at your pace. Grow with purpose.</p>
        <span>© 2026 SkillTrack</span>
      </footer>
    </div>
  )
}

export default Home
