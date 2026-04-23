import React from 'react'
import './App.css';
import Header from './Components/header';
import Home from './Components/Home';
import About from './Components/About';
import Skills from './Components/Skill';    // 's' hata diya kyunki file ka naam Skill.jsx hai
import Projects from './Components/Project'; // Check karein agar file Project.jsx hai to 's' hatayein
import Blogs from './Components/Blog';       // Check karein agar file Blog.jsx hai to 's' hatayein
import Feedback from './Components/Feedback';
import Contact from './Components/Contact';
function App() {
  return (
    <div className="App">
      <Header />
      <Home />
      <About />
      <Skills />
      <Projects />
      <Blogs />
      <Feedback />
      <Contact />
    </div>
  )
}

export default App