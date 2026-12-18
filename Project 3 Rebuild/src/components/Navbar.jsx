import { Link, NavLink } from 'react-router-dom'

function Navbar() {
  const linkStyle = ({ isActive }) =>
    isActive
      ? 'text-purple-400 font-bold'
      : 'text-white hover:text-purple-400'

  return (
    <nav className="bg-gray-900 px-6 py-5 flex flex-wrap justify-between items-center gap-4">
      <Link to="/" className="text-2xl font-bold text-purple-400">
        TV Explorer
      </Link>

      <div className="flex flex-wrap gap-5">
        <NavLink to="/" className={linkStyle}>Home</NavLink>
        <NavLink to="/search" className={linkStyle}>Search</NavLink>
        <NavLink to="/watchlist" className={linkStyle}>Watchlist</NavLink>
        <NavLink to="/contact" className={linkStyle}>Contact</NavLink>
      </div>
    </nav>
  )
}

export default Navbar
