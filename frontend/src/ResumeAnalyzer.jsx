import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs'

// PDF.js worker
pdfjsLib.GlobalWorkerOptions.workerSrc =
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/5.6.205/pdf.worker.min.mjs'


// =====================================================
// SKILL CATEGORIES
// =====================================================

const skillCategories = {
  'Programming Languages': [
    'Python',
    'Java',
    'C',
    'C++',
    'JavaScript',
    'TypeScript'
  ],

  'Web Technologies': [
    'HTML',
    'CSS',
    'React.js',
    'Node.js',
    'Express.js',
    'Spring Boot',
    'Flask'
  ],

  Databases: [
    'SQL',
    'MySQL',
    'MongoDB',
    'PostgreSQL'
  ],

  'Cloud & DevOps': [
    'AWS',
    'Azure',
    'Google Cloud',
    'Docker',
    'Kubernetes',
    'Git',
    'GitHub',
    'Linux'
  ],

  'AI & Data': [
    'Machine Learning',
    'Deep Learning',
    'Data Science',
    'Data Structures',
    'Algorithms',
    'Power BI'
  ]
}


// =====================================================
// ALL SKILLS
// =====================================================

const allSkills = Object.values(skillCategories).flat()


// =====================================================
// SKILL ALIASES
// This prevents React and React.js being counted separately
// =====================================================

const skillAliases = {
  'react.js': 'React.js',
  react: 'React.js',

  'node.js': 'Node.js',
  node: 'Node.js',

  'spring boot': 'Spring Boot',

  javascript: 'JavaScript',
  js: 'JavaScript',

  typescript: 'TypeScript',
  ts: 'TypeScript',

  python: 'Python',
  java: 'Java',

  'c++': 'C++',
  cpp: 'C++',

  html: 'HTML',
  css: 'CSS',

  sql: 'SQL',
  mysql: 'MySQL',
  mongodb: 'MongoDB',
  postgresql: 'PostgreSQL',

  aws: 'AWS',
  azure: 'Azure',

  'google cloud': 'Google Cloud',
  gcp: 'Google Cloud',

  docker: 'Docker',
  kubernetes: 'Kubernetes',

  git: 'Git',
  github: 'GitHub',

  linux: 'Linux',

  flask: 'Flask',
  'express.js': 'Express.js',

  'machine learning': 'Machine Learning',
  'deep learning': 'Deep Learning',
  'data science': 'Data Science',

  'data structures': 'Data Structures',
  algorithms: 'Algorithms',

  'power bi': 'Power BI'
}


// =====================================================
// CREATE SAFE REGEX FOR SKILL MATCHING
// Prevents C matching CONTACT
// =====================================================

const escapeRegex = (text) => {
  return text.replace(
    /[.*+?^${}()|[\]\\]/g,
    '\\$&'
  )
}


// =====================================================
// CHECK WHETHER SKILL EXISTS AS A WHOLE WORD
// =====================================================

const containsSkill = (
  resumeText,
  skill
) => {

  const escapedSkill =
    escapeRegex(skill)

  const regex = new RegExp(
    `(^|[^a-zA-Z0-9+#.])${escapedSkill}(?=$|[^a-zA-Z0-9+#.])`,
    'i'
  )

  return regex.test(resumeText)
}


// =====================================================
// RESUME ANALYZER COMPONENT
// =====================================================

function ResumeAnalyzer({
  setResumeSkills
}) {

  const navigate = useNavigate()

  const [
    selectedFile,
    setSelectedFile
  ] = useState(null)

  const [
    analysis,
    setAnalysis
  ] = useState(null)

  const [
    loading,
    setLoading
  ] = useState(false)

  const [
    error,
    setError
  ] = useState('')


  // ===================================================
  // HANDLE FILE SELECTION
  // ===================================================

  const handleFileChange = (
    event
  ) => {

    const file =
      event.target.files[0]

    if (!file) {
      return
    }


    // Check PDF format

    if (
      file.type !==
      'application/pdf'
    ) {

      setError(
        'Please upload a PDF resume.'
      )

      setSelectedFile(null)

      return
    }


    // Save selected file

    setSelectedFile(file)

    setAnalysis(null)

    setError('')


    // Clear previous resume data

    if (setResumeSkills) {
      setResumeSkills([])
    }


    sessionStorage.removeItem(
      'resumeSkills'
    )

    sessionStorage.removeItem(
      'resumeAnalysis'
    )

    sessionStorage.removeItem(
      'skillCoverage'
    )

  }


  // ===================================================
  // EXTRACT TEXT FROM PDF
  // ===================================================

  const extractTextFromPDF =
    async (file) => {

      const arrayBuffer =
        await file.arrayBuffer()


      const pdf =
        await pdfjsLib
          .getDocument({
            data: arrayBuffer
          })
          .promise


      let fullText = ''


      // Read every page

      for (
        let pageNumber = 1;
        pageNumber <= pdf.numPages;
        pageNumber++
      ) {

        const page =
          await pdf.getPage(
            pageNumber
          )


        const textContent =
          await page.getTextContent()


        const pageText =
          textContent.items
            .map(
              (item) =>
                item.str
            )
            .join(' ')


        fullText +=
          pageText + ' '

      }


      return fullText.trim()

    }


  // ===================================================
  // DETECT SKILLS
  // ===================================================

  const detectSkills = (
    resumeText
  ) => {

    const detectedSkills = []


    // Check every skill

    allSkills.forEach(
      (skill) => {

        if (
          containsSkill(
            resumeText,
            skill
          )
        ) {

          // Convert detected skill
          // to canonical name

          const canonicalSkill =
            skillAliases[
              skill.toLowerCase()
            ] || skill


          // Avoid duplicates

          if (
            !detectedSkills.includes(
              canonicalSkill
            )
          ) {

            detectedSkills.push(
              canonicalSkill
            )

          }

        }

      }
    )


    return detectedSkills

  }


  // ===================================================
  // CATEGORIZE SKILLS
  // ===================================================

  const categorizeSkills = (
    detectedSkills
  ) => {

    const categorizedSkills = {}


    Object.entries(
      skillCategories
    ).forEach(
      ([
        category,
        skills
      ]) => {

        const foundSkills =
          skills.filter(
            (skill) => {

              const canonicalSkill =
                skillAliases[
                  skill.toLowerCase()
                ] || skill


              return detectedSkills.includes(
                canonicalSkill
              )

            }
          )


        if (
          foundSkills.length > 0
        ) {

          categorizedSkills[
            category
          ] = foundSkills

        }

      }
    )


    return categorizedSkills

  }


  // ===================================================
  // ANALYZE RESUME
  // ===================================================

  const handleAnalyze =
    async () => {

      // Check file

      if (!selectedFile) {

        alert(
          'Please select a resume first.'
        )

        return

      }


      try {

        setLoading(true)

        setError('')

        setAnalysis(null)


        // =============================================
        // STEP 1: Extract PDF text
        // =============================================

        const resumeText =
          await extractTextFromPDF(
            selectedFile
          )


        // Check extracted text

        if (!resumeText) {

          setError(
            'No text could be extracted from this PDF. The PDF may be scanned or image-based.'
          )

          return

        }


        // =============================================
        // STEP 2: Detect skills
        // =============================================

        const detectedSkills =
          detectSkills(
            resumeText
          )


        // =============================================
        // STEP 3: Categorize skills
        // =============================================

        const categorizedSkills =
          categorizeSkills(
            detectedSkills
          )


        // =============================================
        // STEP 4: Find missing skills
        // =============================================

        const missingSkills =
          allSkills
            .filter(
              (skill) => {

                const canonicalSkill =
                  skillAliases[
                    skill.toLowerCase()
                  ] || skill


                return !detectedSkills.includes(
                  canonicalSkill
                )

              }
            )
            .filter(
              (
                skill,
                index,
                array
              ) => {

                const canonicalSkill =
                  skillAliases[
                    skill.toLowerCase()
                  ] || skill


                return (
                  array.findIndex(
                    (item) =>
                      (
                        skillAliases[
                          item.toLowerCase()
                        ] ||
                        item
                      ) ===
                      canonicalSkill
                  ) === index
                )

              }
            )


        // =============================================
        // STEP 5: Calculate skill coverage
        // =============================================

        const uniqueTotalSkills =
          new Set(
            allSkills.map(
              (skill) =>
                skillAliases[
                  skill.toLowerCase()
                ] || skill
            )
          ).size


        const skillCoverage =
          Math.round(
            (
              detectedSkills.length /
              uniqueTotalSkills
            ) * 100
          )


        // =============================================
        // STEP 6: Create analysis result
        // =============================================

        const analysisResult = {

          fileName:
            selectedFile.name,

          extractedText:
            resumeText,

          skills:
            detectedSkills,

          categorizedSkills:
            categorizedSkills,

          missingSkills:
            missingSkills.slice(
              0,
              8
            ),

          skillCoverage:
            skillCoverage

        }


        // =============================================
        // STEP 7: Update React state
        // =============================================

        setAnalysis(
          analysisResult
        )


        // =============================================
        // STEP 8: Send skills to App.jsx
        // =============================================

        if (
          setResumeSkills
        ) {

          setResumeSkills(
            detectedSkills
          )

        }


        // =============================================
        // STEP 9: Save resume skills
        // Used by JobMatcher
        // =============================================

        sessionStorage.setItem(
          'resumeSkills',
          JSON.stringify(
            detectedSkills
          )
        )


        // =============================================
        // STEP 10: Save complete analysis
        // Used by Dashboard
        // =============================================

        sessionStorage.setItem(
          'resumeAnalysis',
          JSON.stringify(
            analysisResult
          )
        )


        // =============================================
        // STEP 11: Save skill coverage
        // =============================================

        sessionStorage.setItem(
          'skillCoverage',
          String(
            skillCoverage
          )
        )


      } catch (err) {

        console.error(
          'PDF Analysis Error:',
          err
        )


        setError(
          `PDF Analysis Error: ${
            err.message ||
            'Unable to read the PDF.'
          }`
        )


      } finally {

        setLoading(false)

      }

    }


  // ===================================================
  // RENDER UI
  // ===================================================

  return (

    <div className="analyzer-container">

      <h1>
        Resume Analyzer
      </h1>


      <p>
        Upload your resume and analyze
        your technical skills.
      </p>


      {/* =============================================
          RESUME UPLOAD
      ============================================== */}

      <input
        type="file"
        accept=".pdf,application/pdf"
        onChange={
          handleFileChange
        }
      />


      <br />
      <br />


      {/* =============================================
          SELECTED FILE
      ============================================== */}

      {selectedFile && (

        <p>

          <strong>
            Selected Resume:
          </strong>{' '}

          {selectedFile.name}

        </p>

      )}


      {/* =============================================
          ANALYZE BUTTON
      ============================================== */}

      <button
        onClick={
          handleAnalyze
        }
        disabled={
          loading
        }
      >

        {loading
          ? 'Analyzing Resume...'
          : 'Analyze Resume'}

      </button>


      {/* =============================================
          ERROR MESSAGE
      ============================================== */}

      {error && (

        <div className="error-card">

          <h3>
            Error
          </h3>

          <p>
            {error}
          </p>

        </div>

      )}


      {/* =============================================
          ANALYSIS RESULTS
      ============================================== */}

      {analysis && (

        <div className="analysis-results">

          <h2>
            Resume Analysis Results
          </h2>


          {/* =========================================
              FILE NAME
          ========================================== */}

          <p>

            <strong>
              Resume:
            </strong>{' '}

            {analysis.fileName}

          </p>


          {/* =========================================
              SKILL COVERAGE
          ========================================== */}

          <div className="score-card">

            <h3>
              Skill Coverage
            </h3>

            <p className="score">

              {analysis.skillCoverage}%

            </p>

          </div>


          {/* =========================================
              SKILLS FOUND
          ========================================== */}

          <h3>
            Skills Found
          </h3>


          <p>

            <strong>
              {analysis.skills.length}
            </strong>{' '}

            unique technical skills
            detected in your resume.

          </p>


          {/* =========================================
              CATEGORIZED SKILLS
          ========================================== */}

          {Object.entries(
            analysis.categorizedSkills
          ).map(
            (
              [
                category,
                skills
              ]
            ) => (

              <div
                key={
                  category
                }
                className="skill-category"
              >

                <h4>
                  {category}
                </h4>


                <ul>

                  {skills.map(
                    (skill) => (

                      <li
                        key={
                          skill
                        }
                      >

                        {skill}

                      </li>

                    )
                  )}

                </ul>

              </div>

            )
          )}


          {/* =========================================
              RECOMMENDED SKILLS
          ========================================== */}

          <h3>
            Recommended Skills to Learn
          </h3>


          {analysis.missingSkills.length >
          0 ? (

            <ul>

              {analysis.missingSkills.map(
                (skill) => (

                  <li
                    key={
                      skill
                    }
                  >

                    {skill}

                  </li>

                )
              )}

            </ul>

          ) : (

            <p>

              🎉 Your resume contains
              all currently tracked skills!

            </p>

          )}


          <br />


          {/* =========================================
              JOB MATCHER BUTTON
          ========================================== */}

          <button
            onClick={() =>
              navigate(
                '/job-matcher'
              )
            }
          >

            Find My Job Match

          </button>


          {' '}


          {/* =========================================
              DASHBOARD BUTTON
          ========================================== */}

          <button
            onClick={() =>
              navigate(
                '/dashboard'
              )
            }
          >

            View Dashboard

          </button>


          {/* =========================================
              EXTRACTED RESUME TEXT
          ========================================== */}

          <h3>
            Extracted Resume Text
          </h3>


          <div
            className="extracted-text"
          >

            <p>

              {analysis.extractedText}

            </p>

          </div>

        </div>

      )}

    </div>

  )

}


export default ResumeAnalyzer