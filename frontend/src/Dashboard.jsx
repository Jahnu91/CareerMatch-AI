import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Dashboard() {
  const navigate = useNavigate()

  const [user, setUser] = useState(null)
  const [resumeAnalysis, setResumeAnalysis] = useState(null)
  const [careerMatches, setCareerMatches] = useState([])

  useEffect(() => {
    // Check login status
    const isLoggedIn =
      localStorage.getItem('careerMatchLoggedIn') === 'true'

    // Get current logged-in user
    const savedUser = JSON.parse(
      localStorage.getItem('careerMatchCurrentUser') || 'null'
    )

    // If not logged in, go to login
    if (!isLoggedIn || !savedUser) {
      navigate('/login')
      return
    }

    setUser(savedUser)

    // Get resume analysis
    const savedAnalysis = JSON.parse(
      sessionStorage.getItem('resumeAnalysis') || 'null'
    )

    setResumeAnalysis(savedAnalysis)

    // Get career matches calculated by Job Matcher
    const savedCareerMatches = JSON.parse(
      sessionStorage.getItem('careerMatches') || '[]'
    )

    setCareerMatches(savedCareerMatches)
  }, [navigate])

  // Logout
  const handleLogout = () => {
    localStorage.removeItem('careerMatchLoggedIn')
    localStorage.removeItem('careerMatchCurrentUser')

    // Keep resume analysis and career results
    // so the user can see them again after logging in

    alert('You have been logged out successfully.')

    navigate('/login')
  }

  // Loading
  if (!user) {
    return (
      <div className="dashboard-container">
        <h2>Loading Dashboard...</h2>
      </div>
    )
  }

  // User details
  const userName =
    user.fullName ||
    user.name ||
    'User'

  const userEmail =
    user.email ||
    ''

  // Resume data
  const skills =
    resumeAnalysis?.skills || []

  const skillCoverage =
    resumeAnalysis?.skillCoverage || 0

  const recommendedSkills =
    resumeAnalysis?.missingSkills || []

  // Best career match
  const bestCareer =
    careerMatches.length > 0
      ? careerMatches[0]
      : null

  return (
    <div className="dashboard-container">

      {/* Navigation */}

      <nav>

        <h2>
          CareerMatch AI
        </h2>

        <div className="nav-links">

          <a href="/">
            Home
          </a>

          <a href="/analyzer">
            Resume Analyzer
          </a>

          <a href="/job-matcher">
            Job Matcher
          </a>

          <a href="/roadmap">
            Career Roadmap
          </a>

          <button
            onClick={handleLogout}
          >
            Logout
          </button>

        </div>

      </nav>


      {/* Dashboard Content */}

      <main>

        <h1>
          📊 Welcome, {userName}!
        </h1>

        <p>
          Welcome to your CareerMatch AI Dashboard.
        </p>

        <p>
          Logged in as:{' '}
          <strong>
            {userEmail}
          </strong>
        </p>


        {/* Resume Summary */}

        <div className="card">

          <h2>
            📄 Resume Summary
          </h2>

          {resumeAnalysis ? (

            <>

              <p>
                ✅ Your resume has been analyzed successfully.
              </p>

              <p>
                <strong>
                  Skill Coverage:
                </strong>{' '}
                {skillCoverage}%
              </p>

              <p>
                <strong>
                  Skills Found:
                </strong>{' '}
                {skills.length}
              </p>

              <button
                onClick={() =>
                  navigate('/analyzer')
                }
              >
                View Resume Analysis
              </button>

            </>

          ) : (

            <>

              <p>
                ⚠️ No resume analyzed yet.
              </p>

              <button
                onClick={() =>
                  navigate('/analyzer')
                }
              >
                Analyze My Resume
              </button>

            </>

          )}

        </div>


        {/* Best Career Match */}

        <div className="card">

          <h2>
            🎯 Best Career Match
          </h2>

          {bestCareer ? (

            <>

              <h3>
                🥇 {bestCareer.role}
              </h3>

              <p>
                Match Score
              </p>

              <h1>
                {bestCareer.matchScore}%
              </h1>

              <p>
                Your resume matches{' '}
                <strong>
                  {bestCareer.matchScore}%
                </strong>{' '}
                of the required skills for this career.
              </p>

              <button
                onClick={() =>
                  navigate(
                    `/roadmap?role=${encodeURIComponent(
                      bestCareer.role
                    )}`
                  )
                }
              >
                View Career Roadmap
              </button>

            </>

          ) : (

            <>

              <p>
                ⚠️ No career match calculated yet.
              </p>

              <p>
                Analyze your resume and find your career matches.
              </p>

              <button
                onClick={() =>
                  navigate('/job-matcher')
                }
              >
                Find My Career Match
              </button>

            </>

          )}

        </div>


        {/* Skill Coverage */}

        <div className="card">

          <h2>
            📈 Skill Coverage
          </h2>

          <h1>
            {skillCoverage}%
          </h1>

          <p>
            Improve your technical skills to
            increase your career opportunities.
          </p>

        </div>


        {/* Your Skills */}

        <div className="card">

          <h2>
            💻 Your Skills
          </h2>

          {skills.length > 0 ? (

            <div>

              {skills.map(
                (skill) => (

                  <span
                    key={skill}
                    style={{
                      display: 'inline-block',
                      margin: '5px',
                      padding: '8px 12px',
                      borderRadius: '20px',
                      background: '#e8f0fe'
                    }}
                  >
                    {skill}
                  </span>

                )
              )}

            </div>

          ) : (

            <p>
              Analyze your resume to see your
              detected skills.
            </p>

          )}

        </div>


        {/* Top Career Matches */}

        <div className="card">

          <h2>
            🏆 Top Career Matches
          </h2>

          {careerMatches.length > 0 ? (

            <>

              {careerMatches.map(
                (career, index) => (

                  <p key={career.role}>

                    <strong>

                      {index === 0
                        ? '🥇'
                        : index === 1
                        ? '🥈'
                        : index === 2
                        ? '🥉'
                        : `#${index + 1}`}

                    </strong>

                    {' '}

                    {career.role}

                    {' '}

                    <strong>
                      {career.matchScore}%
                    </strong>

                  </p>

                )
              )}

              <button
                onClick={() =>
                  navigate('/job-matcher')
                }
              >
                View All Career Matches
              </button>

            </>

          ) : (

            <>

              <p>
                No career matches available yet.
              </p>

              <button
                onClick={() =>
                  navigate('/job-matcher')
                }
              >
                Find Career Matches
              </button>

            </>

          )}

        </div>


        {/* Recommended Skills */}

        <div className="card">

          <h2>
            📚 Recommended Skills to Learn
          </h2>

          <p>
            Learning these skills can improve
            your career opportunities:
          </p>

          {recommendedSkills.length > 0 ? (

            <div>

              {recommendedSkills.map(
                (skill) => (

                  <span
                    key={skill}
                    style={{
                      display: 'inline-block',
                      margin: '5px',
                      padding: '8px 12px',
                      borderRadius: '20px',
                      background: '#fff3cd'
                    }}
                  >
                    {skill}
                  </span>

                )
              )}

            </div>

          ) : (

            <p>
              🎉 No additional skills required
              based on your current analysis.
            </p>

          )}

        </div>


        {/* Career Roadmap */}

        <div className="card">

          <h2>
            🛣️ Your Career Roadmap
          </h2>

          {bestCareer ? (

            <>

              <p>
                Your recommended career path is:
              </p>

              <h3>
                🎯 {bestCareer.role}
              </h3>

              <button
                onClick={() =>
                  navigate(
                    `/roadmap?role=${encodeURIComponent(
                      bestCareer.role
                    )}`
                  )
                }
              >
                Explore Full Roadmap
              </button>

            </>

          ) : (

            <>

              <p>
                Analyze your resume and find a
                career match to get your personalized roadmap.
              </p>

              <button
                onClick={() =>
                  navigate('/roadmap')
                }
              >
                Explore Career Roadmap
              </button>

            </>

          )}

        </div>


        {/* Quick Actions */}

        <div className="card">

          <h2>
            ⚡ Quick Actions
          </h2>

          <button
            onClick={() =>
              navigate('/analyzer')
            }
          >
            📄 Analyze Resume
          </button>

          {' '}

          <button
            onClick={() =>
              navigate('/job-matcher')
            }
          >
            🎯 Find Career Matches
          </button>

          {' '}

          <button
            onClick={() =>
              navigate('/roadmap')
            }
          >
            🛣️ View Career Roadmap
          </button>

        </div>


        {/* Account */}

        <div className="card">

          <h2>
            🔐 Account
          </h2>

          <p>
            You are currently logged in as:
          </p>

          <p>
            <strong>
              {userName}
            </strong>
          </p>

          <p>
            {userEmail}
          </p>

          <button
            onClick={handleLogout}
          >
            Logout
          </button>

        </div>

      </main>

    </div>
  )
}

export default Dashboard