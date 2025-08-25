import { NavLink } from 'react-router-dom'

const linkClass = ({ isActive }) =>
  isActive ? 'nav-link active' : 'nav-link'

export default function NavBar() {
  return (
    <nav className="container navbar" aria-label="Primary">
      <div className="nav-links">
        <NavLink to="/" className={linkClass}>Home</NavLink>
        <NavLink to="/about" className={linkClass}>About Us</NavLink>
        <NavLink to="/services" className={linkClass}>Services</NavLink>
        <NavLink to="/book" className={linkClass}>Book a Ride</NavLink>
        <NavLink to="/contact" className={linkClass}>Contact</NavLink>
      </div>

      <a href="/book" className="btn primary nav-cta">Book Now</a>
    </nav>
  )
}