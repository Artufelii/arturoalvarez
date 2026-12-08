import { useEffect, useRef } from 'react'
import '../styles/Menu.css'

const Menu = ({ openMenu, setOpenMenu }) => {
  const closeRef = useRef(null)

  useEffect(() => {
    if (!openMenu) {
      return undefined
    }

    closeRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenMenu(false)
        document.getElementById('menu-toggle')?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [openMenu, setOpenMenu])

  const closeMenu = () => {
    setOpenMenu(false)
    document.getElementById('menu-toggle')?.focus()
  }

  return (
    <nav
      id="mobile-menu"
      className={`cover ${openMenu ? 'show' : ''}`}
      aria-label="Mobile navigation"
      hidden={!openMenu}
    >
      <button
        ref={closeRef}
        type="button"
        className="button"
        onClick={closeMenu}
        aria-label="Close menu"
      >
        <svg
          aria-hidden="true"
          focusable="false"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          width="24"
          height="24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <ul>
        <li>
          <a href="/" className="link" onClick={() => setOpenMenu(false)}>
            Portfolio
          </a>
        </li>
        <li>
          <a href="#about" className="link" onClick={() => setOpenMenu(false)}>
            About
          </a>
        </li>
        <li>
          <a href="#contact" className="link" onClick={() => setOpenMenu(false)}>
            Contact
          </a>
        </li>
      </ul>
    </nav>
  )
}

export default Menu
