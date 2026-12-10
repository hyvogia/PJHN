import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Contact from './components/Contact'
import Home from './components/Home'
import Navbar from './components/Navbar'

const currentYear = new Date().getFullYear()

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      {/* ---------- Footer ---------- */}
      <section className="footer">
        <p id="custom-footer">@ Hy Vo {currentYear}</p>
      </section>
    </BrowserRouter>
  )
}

export default App
