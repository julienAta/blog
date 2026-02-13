import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'

const categories = ['Philosophy', 'Technology', 'Personal', 'Culture', 'Lifestyle']

export default function Navbar() {
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="border-b border-stone-200 bg-stone-50 sticky top-0 z-50">
      {/* Top bar */}
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="group">
          <h1 className="text-2xl font-black tracking-tighter text-stone-900 group-hover:text-amber-600 transition-colors">
            THE BLOG<span className="text-amber-500">.</span>
          </h1>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {categories.map(cat => (
            <Link
              key={cat}
              to={`/category/${cat.toLowerCase()}`}
              className={`text-xs font-semibold uppercase tracking-widest transition-colors hover:text-amber-600 ${
                location.pathname === `/category/${cat.toLowerCase()}` ? 'text-amber-600' : 'text-stone-500'
              }`}
            >
              {cat}
            </Link>
          ))}
          <Link
            to="/about"
            className={`text-xs font-semibold uppercase tracking-widest transition-colors hover:text-amber-600 ${
              location.pathname === '/about' ? 'text-amber-600' : 'text-stone-500'
            }`}
          >
            About
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 text-stone-600 hover:text-stone-900"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9h16.5m-16.5 6.75h16.5" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav className="md:hidden border-t border-stone-200 px-6 py-4 flex flex-col gap-3">
          {categories.map(cat => (
            <Link
              key={cat}
              to={`/category/${cat.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-stone-600 hover:text-amber-600"
            >
              {cat}
            </Link>
          ))}
          <Link to="/about" onClick={() => setMenuOpen(false)} className="text-sm font-medium text-stone-600 hover:text-amber-600">
            About
          </Link>
        </nav>
      )}
    </header>
  )
}
