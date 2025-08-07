// src/App.jsx
import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './Home'
import CampusDetails from './Components/Campus/CampusDetails'
import EducationDetails from './Components/Hero/EducationDetails' 

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/campus-details" element={<CampusDetails />} />
        <Route path="/education-details" element={<EducationDetails />} /> {/* 👈 New route */}
      </Routes>
    </Router>
  )
}

export default App
