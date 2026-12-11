import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import bannerImg from '../assets/img/banner.jpg'
import logoImg from '../assets/img/logo.png'

const navItemClass =
  "relative block px-3 py-2 list-none md:inline-block after:m-auto after:block after:h-[2px] after:w-0 after:bg-[#f44336] after:transition-all after:duration-500 after:content-[''] hover:after:w-full"

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const subTitle = pathname === '/contact' ? 'Contact Us' : pathname === '/printing' ? 'Printing' : ''
  const headerClass = `relative w-full bg-cover bg-center ${isHome ? 'min-h-screen' : 'h-[50vh] text-center text-white'}`
  const headerStyle = { backgroundImage: `linear-gradient(rgba(4,9,30,0.7),rgba(4,9,30,0.7)),url(${bannerImg})` }
  const navLinksClass = `fixed top-0 z-20 h-screen w-[200px] bg-[#f44336] text-left transition-[right] duration-1000 md:static md:z-auto md:h-auto md:w-auto md:flex-1 md:bg-transparent md:text-right md:transition-none ${menuOpen ? 'right-0' : '-right-[200px]'}`

  return (
    <section className={headerClass} style={headerStyle}>
      <nav className="flex items-center justify-between px-[6%] py-[2%]">
        <Link to="/" onClick={() => setMenuOpen(false)}>
          <img src={logoImg} alt="" className="w-[150px]" />
        </Link>
        <div id="navLinks" className={navLinksClass}>
          <i className="fa fa-times m-2.5 block! cursor-pointer text-[22px]! text-white md:hidden!" onClick={() => setMenuOpen(false)}></i>
          <ul className="p-[30px] md:p-0">
            <li className={navItemClass}>
              <Link to="/" onClick={() => setMenuOpen(false)} className="text-[13px] text-white no-underline">HOME</Link>
            </li>
            <li className={navItemClass}>
              <Link to="/printing" onClick={() => setMenuOpen(false)} className="text-[13px] text-white no-underline">PRINTING</Link>
            </li>
            <li className={navItemClass}>
              <Link to="/contact" onClick={() => setMenuOpen(false)} className="text-[13px] text-white no-underline">CONTACT</Link>
            </li>
          </ul>
        </div>
        <i className="fa fa-bars m-2.5 block! cursor-pointer text-[22px]! text-white md:hidden!" onClick={() => setMenuOpen(true)}></i>
      </nav>
      {isHome ? (
        <div className="absolute top-1/2 left-1/2 w-[90%] -translate-x-1/2 -translate-y-1/2 text-center text-white">
          <h1 className="text-[20px] font-semibold md:text-[62px]">Shipping Marks &amp; Labels</h1>
          <p className="mt-[10px] mb-[40px] p-[10px] text-[14px] leading-[22px] font-light text-white">Simple &amp; Passionate</p>
          <Link to="/contact" className="relative inline-block cursor-pointer border border-white bg-transparent px-[13px] py-3 text-[13px] text-white no-underline transition-colors duration-1000 hover:border-[#f44336] hover:bg-[#f44336]">Visit Us To Know More</Link>
        </div>
      ) : (
        <h1 className="mt-[100px] text-[24px] font-semibold md:text-[36px]">{subTitle}</h1>
      )}
    </section>
  )
}

export default Navbar
