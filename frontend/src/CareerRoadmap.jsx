import { useLocation, useNavigate } from 'react-router-dom'

const roadmaps = {
  'Machine Learning Engineer': {
    icon: '🤖',
    title: 'Machine Learning Engineer',
    description:
      'Build intelligent systems using data, machine learning algorithms, and AI technologies.',

    steps: [
      {
        title: 'Python Programming',
        skills: ['Python', 'OOP', 'Functions', 'Exception Handling'],
        status: 'Foundation'
      },
      {
        title: 'Data Structures & Algorithms',
        skills: ['Arrays', 'Linked Lists', 'Stacks', 'Queues', 'Trees', 'Graphs'],
        status: 'Core Skill'
      },
      {
        title: 'Data Analysis',
        skills: ['NumPy', 'Pandas', 'Data Cleaning', 'Data Visualization'],
        status: 'Learn Next'
      },
      {
        title: 'Machine Learning',
        skills: [
          'Supervised Learning',
          'Unsupervised Learning',
          'Model Evaluation',
          'Feature Engineering'
        ],
        status: 'Core Skill'
      },
      {
        title: 'Machine Learning Libraries',
        skills: ['Scikit-learn', 'Matplotlib', 'Seaborn'],
        status: 'Learn Next'
      },
      {
        title: 'Deep Learning',
        skills: ['Neural Networks', 'TensorFlow', 'PyTorch'],
        status: 'Advanced'
      },
      {
        title: 'ML Deployment',
        skills: ['Flask', 'FastAPI', 'Docker', 'Cloud Deployment'],
        status: 'Advanced'
      },
      {
        title: 'Build ML Projects',
        skills: [
          'Student Performance Prediction',
          'House Price Prediction',
          'Customer Churn Prediction'
        ],
        status: 'Career Ready'
      }
    ]
  },

  'Java Developer': {
    icon: '☕',
    title: 'Java Developer',
    description:
      'Build scalable backend applications and enterprise software using Java.',

    steps: [
      {
        title: 'Core Java',
        skills: ['Java', 'OOP', 'Collections', 'Exception Handling'],
        status: 'Foundation'
      },
      {
        title: 'Data Structures & Algorithms',
        skills: ['Arrays', 'Linked Lists', 'Stacks', 'Queues', 'Trees'],
        status: 'Core Skill'
      },
      {
        title: 'Database Development',
        skills: ['SQL', 'MySQL', 'JDBC'],
        status: 'Core Skill'
      },
      {
        title: 'Spring Boot',
        skills: ['Spring Boot', 'Dependency Injection', 'Controllers', 'Services'],
        status: 'Learn Next'
      },
      {
        title: 'REST API Development',
        skills: ['REST API', 'HTTP Methods', 'JSON', 'Postman'],
        status: 'Learn Next'
      },
      {
        title: 'Spring Security',
        skills: ['Authentication', 'Authorization', 'JWT'],
        status: 'Advanced'
      },
      {
        title: 'Build Java Projects',
        skills: [
          'Employee Management System',
          'E-commerce Backend',
          'Job Portal Backend'
        ],
        status: 'Career Ready'
      }
    ]
  },

  'Python Developer': {
    icon: '🐍',
    title: 'Python Developer',
    description:
      'Develop web applications, APIs, automation tools, and backend systems using Python.',

    steps: [
      {
        title: 'Python Fundamentals',
        skills: ['Python', 'OOP', 'Functions', 'Modules'],
        status: 'Foundation'
      },
      {
        title: 'Data Structures & Algorithms',
        skills: ['Arrays', 'Lists', 'Stacks', 'Queues', 'Dictionaries'],
        status: 'Core Skill'
      },
      {
        title: 'Database Development',
        skills: ['SQL', 'MySQL', 'PostgreSQL'],
        status: 'Core Skill'
      },
      {
        title: 'Web Framework',
        skills: ['Django', 'Flask', 'FastAPI'],
        status: 'Learn Next'
      },
      {
        title: 'REST API Development',
        skills: ['REST API', 'HTTP', 'JSON', 'Authentication'],
        status: 'Learn Next'
      },
      {
        title: 'Deployment',
        skills: ['Docker', 'Linux', 'Cloud'],
        status: 'Advanced'
      },
      {
        title: 'Build Python Projects',
        skills: [
          'REST API',
          'Job Portal',
          'E-commerce Application'
        ],
        status: 'Career Ready'
      }
    ]
  },

  'Data Analyst': {
    icon: '📊',
    title: 'Data Analyst',
    description:
      'Transform raw data into meaningful insights that help organizations make better decisions.',

    steps: [
      {
        title: 'Excel',
        skills: ['Formulas', 'Pivot Tables', 'Charts', 'Data Cleaning'],
        status: 'Foundation'
      },
      {
        title: 'SQL',
        skills: ['SELECT', 'JOIN', 'GROUP BY', 'Subqueries'],
        status: 'Core Skill'
      },
      {
        title: 'Python for Data Analysis',
        skills: ['Python', 'Pandas', 'NumPy'],
        status: 'Learn Next'
      },
      {
        title: 'Statistics',
        skills: ['Probability', 'Distributions', 'Hypothesis Testing'],
        status: 'Learn Next'
      },
      {
        title: 'Data Visualization',
        skills: ['Power BI', 'Matplotlib', 'Seaborn'],
        status: 'Learn Next'
      },
      {
        title: 'Build Data Projects',
        skills: [
          'Sales Dashboard',
          'Customer Analysis',
          'Business Intelligence Dashboard'
        ],
        status: 'Career Ready'
      }
    ]
  },

  'Full Stack Developer': {
    icon: '🌐',
    title: 'Full Stack Developer',
    description:
      'Build complete web applications covering both frontend and backend development.',

    steps: [
      {
        title: 'Web Fundamentals',
        skills: ['HTML', 'CSS', 'Responsive Design'],
        status: 'Foundation'
      },
      {
        title: 'JavaScript',
        skills: ['ES6+', 'Promises', 'Async/Await', 'APIs'],
        status: 'Core Skill'
      },
      {
        title: 'Frontend Development',
        skills: ['React', 'Components', 'Hooks', 'React Router'],
        status: 'Learn Next'
      },
      {
        title: 'Backend Development',
        skills: ['Node.js', 'Express.js', 'REST API'],
        status: 'Learn Next'
      },
      {
        title: 'Databases',
        skills: ['SQL', 'MySQL', 'MongoDB'],
        status: 'Core Skill'
      },
      {
        title: 'Deployment',
        skills: ['Git', 'Docker', 'Cloud'],
        status: 'Advanced'
      },
      {
        title: 'Build Full Stack Projects',
        skills: [
          'Job Portal',
          'E-commerce Website',
          'Social Media Application'
        ],
        status: 'Career Ready'
      }
    ]
  },

  'Cloud Engineer': {
    icon: '☁️',
    title: 'Cloud Engineer',
    description:
      'Design, deploy, and manage scalable cloud infrastructure and applications.',

    steps: [
      {
        title: 'Linux Fundamentals',
        skills: ['Linux Commands', 'File Systems', 'Permissions'],
        status: 'Foundation'
      },
      {
        title: 'Cloud Fundamentals',
        skills: ['AWS', 'Azure', 'Google Cloud'],
        status: 'Core Skill'
      },
      {
        title: 'Networking',
        skills: ['IP', 'DNS', 'HTTP', 'VPC'],
        status: 'Core Skill'
      },
      {
        title: 'Containers',
        skills: ['Docker', 'Docker Compose'],
        status: 'Learn Next'
      },
      {
        title: 'Container Orchestration',
        skills: ['Kubernetes', 'Pods', 'Deployments', 'Services'],
        status: 'Advanced'
      },
      {
        title: 'Infrastructure Automation',
        skills: ['Terraform', 'CI/CD', 'GitHub Actions'],
        status: 'Advanced'
      },
      {
        title: 'Build Cloud Projects',
        skills: [
          'Deploy Web Application',
          'Dockerized Application',
          'Kubernetes Deployment'
        ],
        status: 'Career Ready'
      }
    ]
  }
}

function CareerRoadmap() {
  const location = useLocation()
  const navigate = useNavigate()

  const params = new URLSearchParams(location.search)
  const role = params.get('role')

  const roadmap = roadmaps[role] || roadmaps['Machine Learning Engineer']

  return (
    <div className="career-roadmap-page">

      <button onClick={() => navigate('/job-matcher')}>
        ← Back to Career Matches
      </button>

      <div className="roadmap-header">

        <div className="roadmap-icon">
          {roadmap.icon}
        </div>

        <h1>
          {roadmap.title} Career Roadmap
        </h1>

        <p>
          {roadmap.description}
        </p>

      </div>

      <div className="roadmap-container">

        <h2>
          🛣️ Your Career Roadmap
        </h2>

        <p>
          Follow these steps to build the skills required
          for a successful career as a {roadmap.title}.
        </p>

        <div className="roadmap-steps">

          {roadmap.steps.map((step, index) => (

            <div
              className="roadmap-step"
              key={step.title}
            >

              <div className="step-number">
                {index + 1}
              </div>

              <div className="step-content">

                <div className="step-title-row">

                  <h3>
                    {step.title}
                  </h3>

                  <span className="step-status">
                    {step.status}
                  </span>

                </div>

                <div className="step-skills">

                  {step.skills.map((skill) => (

                    <span
                      className="skill-tag"
                      key={skill}
                    >
                      {skill}
                    </span>

                  ))}

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

      <div className="roadmap-footer">

        <h2>
          🎯 Your Goal
        </h2>

        <p>
          Build strong fundamentals, complete practical
          projects, and continuously improve your skills
          to become a successful {roadmap.title}.
        </p>

      </div>

    </div>
  )
}

export default CareerRoadmap