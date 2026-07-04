import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from "../src/Components/Navbar";
import ScrollToTop from './Components/ScrollToTop'
import ContactUS from './Components/ContactUS'
import { Routes, Route } from "react-router-dom";
import Gallary from './Components/Gallary'
import Home from './Components/Home'
import Footer from "./Components/Footer"

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <ScrollToTop />

      <Navbar />
 
      <Routes>
        <Route path="/"  element={<Home/>}  />
        <Route path="/gallery" element={<Gallary />} />
        <Route path="/contact" element={<ContactUS />} />
      </Routes>
      <Footer />
    </>

  )
}

export default App
