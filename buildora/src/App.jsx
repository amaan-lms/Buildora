import React from "react"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import HowItWorks from "./components/HowItWorks"
import Features from "./components/Features"
import Pricing from "./components/Pricing"
import CTA from "./components/CTA"
import Footer from "./components/Footer"
import Login from "./components/Login"

// Home page component that includes all sections
const HomePage = () => (
  <>
    <Navbar/>
    <Hero/>
    <About/>
    <HowItWorks/>
    <Features/>
    <Pricing/>
    <CTA/>
    <Footer/>
  </>
)

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </Router>
  )
}

export default App
