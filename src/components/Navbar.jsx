import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Calendar, Menu, X } from 'lucide-react';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <Calendar size={20} />
          <span>Campus Event Management System</span>
        </Link>

        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav
          id="primary-navigation"
          className={`navbar-links${menuOpen ? ' is-open' : ''}`}
          aria-label="Main navigation"
        >
          <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
          <NavLink to="/events" onClick={closeMenu}>Browse Events</NavLink>
          <NavLink to="/my-registrations" onClick={closeMenu}>My Registrations</NavLink>
          <NavLink to="/organizer" onClick={closeMenu}>Organizer Dashboard</NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
