import React from 'react'
import { BrowserRouter as Router, Routes, Route, BrowserRouter } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.scss';
import Navbar from './components/Navbar';
import Home from './pages/Home/Home';
import About from './pages/About/About';
import Experience from './pages/Experience/Experience';
import Project from './pages/Project/Project';

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/Experience' element={<Experience />} />
        <Route path='/Project' element={<Project />} />
        <Route path='/Contact' element={<About />} />
      </Routes>
    </BrowserRouter>

  )
}

export default App
