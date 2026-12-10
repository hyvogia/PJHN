import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logoImg from '../assets/img/logo.png'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const isContact = pathname === '/contact'

  return (
    <section className={isContact ? 'sub-header' : 'header'}>
      <nav>
        <Link to="/" onClick={() => setMenuOpen(false)}>
          <img src={logoImg} alt="" />
        </Link>
        <div
          className="nav-links"
          id="navLinks"
          style={{ right: menuOpen ? '0' : '-200px' }}
        >
          <i className="fa fa-times" onClick={() => setMenuOpen(false)}></i>
          <ul>
            <li>
              <Link to="/" onClick={() => setMenuOpen(false)}>
                HOME
              </Link>
            </li>
            <li>
              <Link to="/contact" onClick={() => setMenuOpen(false)}>
                CONTACT
              </Link>
            </li>
          </ul>
        </div>
        <i className="fa fa-bars" onClick={() => setMenuOpen(true)}></i>
      </nav>
      {isContact ? (
        <h1>Contact Us</h1>
      ) : (
        <div className="text-box">
          <h1>Shipping Marks &amp; Labels</h1>
          <p>Simple &amp; Passionate</p>
          <Link to="/contact" className="hero-btn">
            Visit Us To Know More
          </Link>
        </div>
      )}
    </section>
  )
}

export default Navbar
