import './App.css'

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate
} from 'react-router-dom'

import { useState } from 'react'

import ResumeAnalyzer from './ResumeAnalyzer'
import JobMatcher from './JobMatcher'
import CareerRoadmap from './CareerRoadmap'
import Dashboard from './Dashboard'
import Login from './Login'
import Signup from './Signup'


// ===============================
// HOME PAGE
// ===============================

function Home() {
  const navigate = useNavigate()

  return (
    <div>

      {/* Navigation Bar */}

      <nav>

        <h2>
          CareerMatch AI
        </h2>

        <div className="nav-links">

          <Link to="/">
            Home
          </Link>

          <Link to="/analyzer">
            Resume Analyzer
          </Link>

          <Link to="/job-matcher">
            Job Matcher
          </Link>

          <Link to="/dashboard">
            Dashboard
          </Link>

          <Link to="/login">
            Login
          </Link>

          <Link to="/signup">
            Sign Up
          </Link>

        </div>

      </nav>


      {/* Hero Section */}

      <main className="hero-section">

        <h1>
          AI-Powered Resume Analyzer & Job Matcher
        </h1>

        <p>
          Analyze your resume, discover missing skills,
          and find your perfect job match.
        </p>

        <button
          onClick={() =>
            navigate('/analyzer')
          }
        >
          Get Started
        </button>

      </main>

    </div>
  )
}


// ===============================
// MAIN APP
// ===============================

function App() {

  const [resumeSkills, setResumeSkills] =
    useState([])


  return (

    <BrowserRouter>

      <Routes>


        {/* =========================
            HOME
        ========================= */}

        <Route
          path="/"
          element={
            <Home />
          }
        />


        {/* =========================
            RESUME ANALYZER
        ========================= */}

        <Route
          path="/analyzer"
          element={
            <ResumeAnalyzer
              setResumeSkills={
                setResumeSkills
              }
            />
          }
        />


        {/* =========================
            JOB MATCHER
        ========================= */}

        <Route
          path="/job-matcher"
          element={
            <JobMatcher
              resumeSkills={
                resumeSkills
              }
            />
          }
        />


        {/* =========================
            CAREER ROADMAP
        ========================= */}

        <Route
          path="/roadmap"
          element={
            <CareerRoadmap />
          }
        />


        {/* =========================
            DASHBOARD
        ========================= */}

        <Route
          path="/dashboard"
          element={
            <Dashboard />
          }
        />


        {/* =========================
            LOGIN
        ========================= */}

        <Route
          path="/login"
          element={
            <Login />
          }
        />


        {/* =========================
            SIGNUP
        ========================= */}

        <Route
          path="/signup"
          element={
            <Signup />
          }
        />


      </Routes>

    </BrowserRouter>

  )
}


export default App