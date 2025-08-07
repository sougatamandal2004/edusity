// src/Pages/EducationDetails.jsx
import React from 'react'

const EducationDetails = () => {
  return (
    <div style={styles.container}>
      <div style={styles.contentBox}>
        <h1 style={styles.heading}>We Ensure Better Education for a Better World</h1>
        <p style={styles.paragraph}>
          Our cutting-edge curriculum is designed to empower students with the knowledge, skills,
          and experiences needed to excel in the dynamic field of education.
        </p>
        <p style={styles.paragraph}>
          We focus on <strong>holistic development</strong>, blending theoretical understanding with real-world
          applications. Our faculty members are <em>industry experts</em> and passionate educators who mentor students
          with personalized attention.
        </p>
        <p style={styles.paragraph}>
          Through <span style={styles.highlight}>workshops</span>, <span style={styles.highlight}>internships</span>,
          and <span style={styles.highlight}>global exposure</span>, we prepare learners to meet the challenges of tomorrow.
          Our mission goes beyond academics — we aim to shape <strong>responsible citizens and future leaders</strong>.
        </p>
      </div>
    </div>
  )
}

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(to right, #e0f7fa, #f9fbe7)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '3rem 1rem',
  },
  contentBox: {
    maxWidth: '800px',
    background: '#ffffffcc',
    padding: '2rem 3rem',
    borderRadius: '20px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
  },
  heading: {
    fontSize: '2.5rem',
    marginBottom: '1.5rem',
    color: '#2c3e50',
    fontWeight: '700',
    textAlign: 'center',
  },
  paragraph: {
    fontSize: '1.1rem',
    lineHeight: '1.8',
    marginBottom: '1.2rem',
    color: '#333',
  },
  highlight: {
    color: '#00796b',
    fontWeight: '600',
  }
}

export default EducationDetails
