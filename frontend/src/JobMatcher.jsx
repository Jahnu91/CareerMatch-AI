import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const jobRoles = {
  'Python Developer': {
    skills: [
      'Python',
      'SQL',
      'Git',
      'Django',
      'Flask',
      'REST API'
    ],
    project:
      'Build a Python REST API using Flask and MySQL.'
  },

  'Java Developer': {
    skills: [
      'Java',
      'SQL',
      'Git',
      'Spring Boot',
      'REST API',
      'MySQL'
    ],
    project:
      'Build a Java Spring Boot Employee Management REST API with MySQL.'
  },

  'Full Stack Developer': {
    skills: [
      'JavaScript',
      'HTML',
      'CSS',
      'React',
      'Node.js',
      'SQL',
      'Git'
    ],
    project:
      'Build a full-stack job portal using React, Node.js, Express, and SQL.'
  },

  'Data Analyst': {
    skills: [
      'Python',
      'SQL',
      'Excel',
      'Power BI',
      'Data Analysis',
      'Statistics'
    ],
    project:
      'Analyze a real-world dataset and create an interactive Power BI dashboard.'
  },

  'Machine Learning Engineer': {
    skills: [
      'Python',
      'Machine Learning',
      'Data Structures',
      'Algorithms',
      'SQL',
      'Git'
    ],
    project:
      'Build a machine learning model to predict student performance using Python.'
  },

  'Cloud Engineer': {
    skills: [
      'AWS',
      'Azure',
      'Google Cloud',
      'Linux',
      'Docker',
      'Kubernetes',
      'Git'
    ],
    project:
      'Deploy a containerized web application using Docker and Kubernetes on a cloud platform.'
  }
}


// Normalize skill names
const normalizeSkill = (skill) => {
  const normalized = skill
    .toLowerCase()
    .trim()

  const aliases = {
    'react.js': 'react',
    'reactjs': 'react',
    'node.js': 'node.js',
    'nodejs': 'node.js',
    'springboot': 'spring boot',
    'spring boot': 'spring boot',
    'microsoft azure': 'azure',
    'google cloud platform': 'google cloud'
  }

  return aliases[normalized] || normalized
}


function JobMatcher({ resumeSkills = [] }) {

  const navigate = useNavigate()

  const [result, setResult] = useState(null)


  // Get saved resume skills
  const savedSkills = JSON.parse(
    sessionStorage.getItem(
      'resumeSkills'
    ) || '[]'
  )


  // Use skills from App.jsx or sessionStorage
  const actualResumeSkills =
    resumeSkills.length > 0
      ? resumeSkills
      : savedSkills


  // Calculate career matches
  const calculateCareerMatches = () => {

    const normalizedResumeSkills =
      actualResumeSkills.map(
        normalizeSkill
      )


    const careerMatches =
      Object.entries(jobRoles).map(
        ([role, data]) => {

          const matchingSkills =
            data.skills.filter(
              (skill) =>
                normalizedResumeSkills.includes(
                  normalizeSkill(skill)
                )
            )


          const missingSkills =
            data.skills.filter(
              (skill) =>
                !normalizedResumeSkills.includes(
                  normalizeSkill(skill)
                )
            )


          const matchScore =
            Math.round(
              (
                matchingSkills.length /
                data.skills.length
              ) * 100
            )


          return {
            role,
            matchScore,
            matchingSkills,
            missingSkills,
            project: data.project
          }
        }
      )


    // Sort highest score first
    careerMatches.sort(
      (a, b) =>
        b.matchScore - a.matchScore
    )


    return careerMatches
  }


  // Find matches
  const handleFindMatches = () => {

    if (
      actualResumeSkills.length === 0
    ) {

      alert(
        'Please analyze your resume first.'
      )

      navigate('/analyzer')

      return
    }


    const matches =
  calculateCareerMatches()

setResult(matches)

sessionStorage.setItem(
  'careerMatches',
  JSON.stringify(matches)
)


    // Save matches for Dashboard
    sessionStorage.setItem(
      'careerMatches',
      JSON.stringify(matches)
    )


    // Save best career
    if (matches.length > 0) {

      sessionStorage.setItem(
        'bestCareer',
        JSON.stringify(
          matches[0]
        )
      )
    }
  }


  // Open roadmap
  const handleViewCareerPath = (
    role
  ) => {

    navigate(
      `/roadmap?role=${encodeURIComponent(
        role
      )}`
    )
  }


  return (

    <div className="matcher-container">

      {/* Header */}

      <h1>
        🎯 Career Job Matcher
      </h1>

      <p>
        Discover which career roles best match
        your resume skills.
      </p>


      {/* Back Button */}

      <button
        onClick={() =>
          navigate('/dashboard')
        }
      >
        ← Back to Dashboard
      </button>


      <br />
      <br />


      {/* Resume Status */}

      {actualResumeSkills.length > 0 ? (

        <div className="card">

          <h2>
            ✅ Resume Ready
          </h2>

          <p>
            We found{' '}
            <strong>
              {actualResumeSkills.length}
            </strong>{' '}
            relevant skills in your resume.
          </p>

          <p>
            Your skills:
          </p>

          <div>

            {actualResumeSkills.map(
              (skill) => (

                <span
                  key={skill}
                  style={{
                    display:
                      'inline-block',
                    margin: '5px',
                    padding:
                      '8px 12px',
                    borderRadius:
                      '20px',
                    background:
                      '#e8f0fe'
                  }}
                >
                  {skill}
                </span>

              )
            )}

          </div>

        </div>

      ) : (

        <div className="error-card">

          <h2>
            ⚠️ No Resume Found
          </h2>

          <p>
            Please analyze your resume before
            finding career matches.
          </p>

          <button
            onClick={() =>
              navigate('/analyzer')
            }
          >
            Analyze My Resume
          </button>

        </div>

      )}


      {/* Find Matches */}

      <div className="card">

        <h2>
          🎯 Find Your Best Career Matches
        </h2>

        <p>
          Our system compares your resume skills
          with multiple career roles and ranks
          your best matches.
        </p>

        <button
          onClick={
            handleFindMatches
          }
        >
          Find My Best Career Matches
        </button>

      </div>


      {/* Results */}

      {result && (

        <div className="result-section">

          <h2>
            🏆 Your Career Recommendations
          </h2>

          <p>
            Based on your resume skills, here
            are your best matching career paths.
          </p>


          {/* Career List */}

          <div className="career-list">

            {result.map(
              (career, index) => (

                <div
                  className="card"
                  key={career.role}
                >

                  {/* Role */}

                  <h2>

                    {index === 0
                      ? '🥇'
                      : index === 1
                      ? '🥈'
                      : index === 2
                      ? '🥉'
                      : `#${index + 1}`}

                    {' '}

                    {career.role}

                  </h2>


                  {/* Score */}

                  <div className="score-card">

                    <h3>
                      Match Score
                    </h3>

                    <div className="score">

                      {career.matchScore}%

                    </div>

                    <p>

                      Your resume matches{' '}

                      <strong>
                        {career.matchScore}%
                      </strong>{' '}

                      of the required skills.

                    </p>

                  </div>


                  {/* Skills */}

                  <div className="skill-grid">


                    {/* Matching Skills */}

                    <div className="skill-card">

                      <h3>
                        ✅ Skills You Have
                      </h3>


                      {career.matchingSkills.length >
                      0 ? (

                        <ul>

                          {career.matchingSkills.map(
                            (skill) => (

                              <li
                                key={skill}
                              >
                                {skill}
                              </li>

                            )
                          )}

                        </ul>

                      ) : (

                        <p>
                          No matching skills found.
                        </p>

                      )}

                    </div>


                    {/* Missing Skills */}

                    <div className="skill-card">

                      <h3>
                        ⚠️ Skills You Need
                      </h3>


                      {career.missingSkills.length >
                      0 ? (

                        <ul>

                          {career.missingSkills.map(
                            (skill) => (

                              <li
                                key={skill}
                              >
                                {skill}
                              </li>

                            )
                          )}

                        </ul>

                      ) : (

                        <p>
                          🎉 You have all the
                          required skills!
                        </p>

                      )}

                    </div>

                  </div>


                  {/* Project */}

                  <div className="project-card">

                    <h3>
                      💡 Suggested Project
                    </h3>

                    <p>
                      {career.project}
                    </p>

                  </div>


                  {/* Roadmap Button */}

                  <button
                    onClick={() =>
                      handleViewCareerPath(
                        career.role
                      )
                    }
                  >
                    🛣️ View Career Path
                  </button>

                </div>

              )
            )}

          </div>

        </div>

      )}

    </div>
  )
}


export default JobMatcher