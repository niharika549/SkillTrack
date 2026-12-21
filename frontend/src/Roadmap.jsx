import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import './Roadmap.css'

const roadmapData = {
  Python: {
    Beginner: [
      'Introduction to Python',
      'Variables and Data Types',
      'Operators',
      'Input and Output',
      'Conditional Statements',
      'Loops',
      'Strings',
      'Lists and Tuples',
      'Functions'
    ],
    Intermediate: [
      'Dictionaries and Sets',
      'List Comprehensions',
      'File Handling',
      'Exception Handling',
      'Modules and Packages',
      'Object-Oriented Programming'
    ],
    Advanced: [
      'Decorators',
      'Generators',
      'Iterators',
      'Regular Expressions',
      'Working with APIs',
      'Python Projects'
    ]
  },

  SQL: {
    Beginner: [
      'Introduction to Databases',
      'Introduction to SQL',
      'SELECT Statement',
      'WHERE Clause',
      'ORDER BY',
      'DISTINCT',
      'INSERT, UPDATE and DELETE'
    ],
    Intermediate: [
      'Aggregate Functions',
      'GROUP BY',
      'HAVING',
      'Joins',
      'Subqueries',
      'Constraints',
      'Views'
    ],
    Advanced: [
      'Window Functions',
      'CTEs',
      'Stored Procedures',
      'Indexes',
      'Query Optimization',
      'Database Design'
    ]
  },

  Java: {
    Beginner: [
      'Introduction to Java',
      'Variables and Data Types',
      'Operators',
      'Conditional Statements',
      'Loops',
      'Arrays',
      'Strings'
    ],
    Intermediate: [
      'Methods',
      'Classes and Objects',
      'Constructors',
      'Inheritance',
      'Polymorphism',
      'Abstraction',
      'Interfaces'
    ],
    Advanced: [
      'Exception Handling',
      'Collections Framework',
      'Generics',
      'Multithreading',
      'File Handling',
      'JDBC'
    ]
  },

  'C Programming': {
    Beginner: [
      'Introduction to C',
      'Structure of a C Program',
      'Variables and Data Types',
      'Input and Output',
      'Operators',
      'Conditional Statements',
      'Loops',
      'Arrays',
      'Strings'
    ],
    Intermediate: [
      'Functions',
      'Recursion',
      'Pointers',
      'Pointer Arithmetic',
      'Structures',
      'Unions',
      'Dynamic Memory Allocation'
    ],
    Advanced: [
      'File Handling',
      'Preprocessor Directives',
      'Function Pointers',
      'Command Line Arguments',
      'Linked Lists',
      'C Mini Projects'
    ]
  },

  'C++': {
    Beginner: [
      'Introduction to C++',
      'C++ Program Structure',
      'Variables and Data Types',
      'Input and Output',
      'Operators',
      'Conditional Statements',
      'Loops',
      'Arrays',
      'Strings'
    ],
    Intermediate: [
      'Functions',
      'References',
      'Pointers',
      'Classes and Objects',
      'Constructors and Destructors',
      'Inheritance',
      'Polymorphism'
    ],
    Advanced: [
      'Operator Overloading',
      'Templates',
      'Exception Handling',
      'STL',
      'File Handling',
      'Smart Pointers',
      'C++ Projects'
    ]
  },

  JavaScript: {
    Beginner: [
      'Introduction to JavaScript',
      'Variables and Data Types',
      'Operators',
      'Input and Output',
      'Conditional Statements',
      'Loops',
      'Functions',
      'Arrays',
      'Objects'
    ],
    Intermediate: [
      'Array Methods',
      'String Methods',
      'DOM Manipulation',
      'Events',
      'ES6 Features',
      'Destructuring',
      'Promises'
    ],
    Advanced: [
      'Async and Await',
      'Fetch API',
      'Error Handling',
      'Closures',
      'Callbacks',
      'Local Storage',
      'JavaScript Projects'
    ]
  },

  'HTML & CSS': {
    Beginner: [
      'Introduction to HTML',
      'HTML Document Structure',
      'HTML Elements',
      'HTML Attributes',
      'Headings and Paragraphs',
      'Links and Images',
      'Lists and Tables',
      'Introduction to CSS',
      'CSS Selectors'
    ],
    Intermediate: [
      'CSS Box Model',
      'Colors and Typography',
      'CSS Display',
      'Flexbox',
      'CSS Grid',
      'Forms',
      'Positioning',
      'Transitions'
    ],
    Advanced: [
      'Responsive Web Design',
      'Media Queries',
      'CSS Animations',
      'Advanced Selectors',
      'CSS Variables',
      'Website Optimization',
      'Portfolio Website Project'
    ]
  },

  React: {
    Beginner: [
      'Introduction to React',
      'Setting Up React',
      'JSX',
      'Components',
      'Props',
      'Event Handling',
      'State with useState',
      'Conditional Rendering'
    ],
    Intermediate: [
      'Lists and Keys',
      'Forms in React',
      'useEffect Hook',
      'React Router',
      'Component Communication',
      'Context API',
      'API Integration'
    ],
    Advanced: [
      'useRef Hook',
      'useMemo Hook',
      'useCallback Hook',
      'Custom Hooks',
      'Performance Optimization',
      'Authentication',
      'React Projects'
    ]
  },

  Django: {
    Beginner: [
      'Introduction to Django',
      'Installing Django',
      'Django Project Structure',
      'Creating Apps',
      'URL Routing',
      'Views',
      'Templates',
      'Static Files'
    ],
    Intermediate: [
      'Models',
      'Django ORM',
      'Database Migrations',
      'Django Admin',
      'Forms',
      'User Authentication',
      'CRUD Operations'
    ],
    Advanced: [
      'Django REST Framework',
      'Serializers',
      'API Development',
      'JWT Authentication',
      'Permissions',
      'Deployment',
      'Django Projects'
    ]
  },

  'Data Structures & Algorithms': {
    Beginner: [
      'Introduction to DSA',
      'Time and Space Complexity',
      'Arrays',
      'Strings',
      'Searching',
      'Sorting',
      'Linked Lists'
    ],
    Intermediate: [
      'Stacks',
      'Queues',
      'Hashing',
      'Recursion',
      'Binary Search Trees',
      'Trees',
      'Heaps'
    ],
    Advanced: [
      'Graphs',
      'Graph Traversal',
      'Dynamic Programming',
      'Greedy Algorithms',
      'Backtracking',
      'Advanced Sorting',
      'Problem Solving Projects'
    ]
  },

  'Power BI': {
    Beginner: [
      'Introduction to Power BI',
      'Power BI Desktop',
      'Importing Data',
      'Data Sources',
      'Power Query Basics',
      'Data Cleaning',
      'Basic Visualizations'
    ],
    Intermediate: [
      'Data Transformation',
      'Data Modeling',
      'Relationships',
      'DAX Introduction',
      'Calculated Columns',
      'Measures',
      'Filters and Slicers'
    ],
    Advanced: [
      'Advanced DAX',
      'Time Intelligence',
      'Row Level Security',
      'Dashboard Design',
      'Power BI Service',
      'Report Publishing',
      'Business Intelligence Project'
    ]
  },

  'Data Science & ML': {
    Beginner: [
      'Introduction to Data Science',
      'Python for Data Science',
      'NumPy Basics',
      'Pandas Basics',
      'Data Cleaning',
      'Exploratory Data Analysis',
      'Data Visualization'
    ],
    Intermediate: [
      'Statistics for Data Science',
      'Probability',
      'Feature Engineering',
      'Linear Regression',
      'Logistic Regression',
      'Decision Trees',
      'Model Evaluation'
    ],
    Advanced: [
      'Random Forest',
      'Clustering',
      'Dimensionality Reduction',
      'Hyperparameter Tuning',
      'Ensemble Learning',
      'Model Deployment',
      'Machine Learning Project'
    ]
  },

  'Data Engineering': {
    Beginner: [
      'Introduction to Data Engineering',
      'Python for Data Engineering',
      'SQL Fundamentals',
      'Databases',
      'Data Formats',
      'ETL and ELT',
      'Data Warehousing'
    ],
    Intermediate: [
      'Advanced SQL',
      'Data Pipelines',
      'Apache Spark Basics',
      'Batch Processing',
      'Data Modeling',
      'Data Quality',
      'Workflow Scheduling'
    ],
    Advanced: [
      'Apache Kafka',
      'Stream Processing',
      'Cloud Data Engineering',
      'Data Lakes',
      'Distributed Systems',
      'Pipeline Optimization',
      'End-to-End Data Pipeline Project'
    ]
  },

  'Cloud Computing': {
    Beginner: [
      'Introduction to Cloud Computing',
      'Cloud Service Models',
      'Cloud Deployment Models',
      'Virtualization',
      'Compute Services',
      'Storage Services',
      'Networking Basics'
    ],
    Intermediate: [
      'AWS Fundamentals',
      'Azure Fundamentals',
      'Google Cloud Basics',
      'Virtual Machines',
      'Cloud Databases',
      'Identity and Access Management',
      'Cloud Networking'
    ],
    Advanced: [
      'Serverless Computing',
      'Containers',
      'Docker',
      'Kubernetes Basics',
      'Cloud Security',
      'Monitoring and Scaling',
      'Cloud Deployment Project'
    ]
  },

  'System Design': {
    Beginner: [
      'Introduction to System Design',
      'Client Server Architecture',
      'HTTP and HTTPS',
      'APIs',
      'Databases',
      'SQL vs NoSQL',
      'Basic Networking'
    ],
    Intermediate: [
      'Load Balancing',
      'Caching',
      'Database Indexing',
      'Replication',
      'Sharding',
      'Message Queues',
      'Monolithic Architecture'
    ],
    Advanced: [
      'Microservices',
      'Distributed Systems',
      'Scalability',
      'Consistency and Availability',
      'CAP Theorem',
      'Fault Tolerance',
      'System Design Case Studies'
    ]
  }
}

const storageKey = 'skilltrack_completed_topics'

function getSavedTopics() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]')
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

function Roadmap() {
  const { courseId } = useParams()
  const navigate = useNavigate()

  const courseName = decodeURIComponent(courseId || '')
  const roadmap = roadmapData[courseName] || roadmapData.Python

  const [completed, setCompleted] = useState([])
  const [activeLevel, setActiveLevel] = useState('Beginner')

  useEffect(() => {
    const savedTopics = getSavedTopics()
    const prefix = `${courseName}::`

    const courseTopics = savedTopics
      .filter(item => typeof item === 'string' && item.startsWith(prefix))
      .map(item => item.slice(prefix.length))

    setCompleted(courseTopics)
  }, [courseName])

  const allTopics = Object.values(roadmap).flat()

  const progress = allTopics.length
    ? Math.round((completed.length / allTopics.length) * 100)
    : 0

  const toggleComplete = (topic) => {
    const topicKey = `${courseName}::${topic}`
    const savedTopics = getSavedTopics()

    const updatedTopics = savedTopics.includes(topicKey)
      ? savedTopics.filter(item => item !== topicKey)
      : [...savedTopics, topicKey]

    localStorage.setItem(storageKey, JSON.stringify(updatedTopics))

    const prefix = `${courseName}::`

    setCompleted(
      updatedTopics
        .filter(item => typeof item === 'string' && item.startsWith(prefix))
        .map(item => item.slice(prefix.length))
    )
  }

  const openLesson = (topic) => {
    navigate(`/lesson/${encodeURIComponent(courseName)}/${encodeURIComponent(topic)}`)
  }

  const openQuiz = (topic) => {
    navigate(`/quiz/${encodeURIComponent(courseName)}/${encodeURIComponent(topic)}`)
  }

  return (
    <div className="roadmap-page">
      <header className="roadmap-header">
        <Link to="/dashboard" className="back-link">
          ← Dashboard
        </Link>

        <h1>SkillTrack</h1>

        <span className="roadmap-label">Learning Roadmap</span>
      </header>

      <main className="roadmap-container">
        <section className="roadmap-intro">
          <p className="eyebrow">YOUR LEARNING JOURNEY</p>

          <h2>{courseName} Roadmap</h2>

          <p>
            Learn step by step, complete topics and test your knowledge
            after every lesson.
          </p>

          <div className="progress-section">
            <div className="progress-info">
              <span>Overall Progress</span>
              <strong>{progress}%</strong>
            </div>

            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>

            <small>
              {completed.length} of {allTopics.length} topics completed
            </small>
          </div>
        </section>

        <section className="level-tabs">
          {Object.keys(roadmap).map(level => (
            <button
              key={level}
              className={activeLevel === level ? 'level-tab active' : 'level-tab'}
              onClick={() => setActiveLevel(level)}
            >
              {level}
            </button>
          ))}
        </section>

        <section className="topics-section">
          <div className="topics-heading">
            <div>
              <p className="eyebrow">YOUR CURRICULUM</p>
              <h3>{activeLevel} Level</h3>
            </div>

            <span>{roadmap[activeLevel].length} Topics</span>
          </div>

          <div className="topic-list">
            {roadmap[activeLevel].map((topic, index) => {
              const isCompleted = completed.includes(topic)

              return (
                <article className="topic-card" key={topic}>
                  <div className="topic-number">
                    {isCompleted ? '✓' : String(index + 1).padStart(2, '0')}
                  </div>

                  <div className="topic-details">
                    <h4
                      onClick={() => openLesson(topic)}
                      style={{ cursor: 'pointer' }}
                    >
                      {topic}
                    </h4>

                    <p>
                      {isCompleted
                        ? '✓ Topic completed'
                        : 'Learn this topic and take its quiz'}
                    </p>
                  </div>

                  <div className="topic-actions">
                    <button
                      className="quiz-button"
                      onClick={() => openQuiz(topic)}
                    >
                      {isCompleted ? 'Retake Quiz' : 'Take Quiz'}
                    </button>

                    <button
                      className={isCompleted
                        ? 'complete-button completed'
                        : 'complete-button'}
                      onClick={() => toggleComplete(topic)}
                    >
                      {isCompleted ? 'Completed ✓' : 'Mark Done'}
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      </main>
    </div>
  )
}

export default Roadmap
