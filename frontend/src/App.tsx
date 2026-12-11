import { BrowserRouter, Route, Routes } from 'react-router-dom'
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
      <section className="w-full py-[30px] text-center">
        <p id="custom-footer" className="p-[10px] text-[14px] leading-[22px] font-light text-[#777]">@ Hy Vo {currentYear}</p>
      </section>
    </BrowserRouter>
  )
}

export default App
