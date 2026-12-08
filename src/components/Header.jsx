import '../styles/App.css'

const Header = ({ openMenu, setOpenMenu }) => {
  return (
    <header className={`header ${openMenu ? 'filter' : ''}`}>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <div className="logo">
        <a href="/" className="a">
          Arturo Alvarez
        </a>
      </div>

      <nav className="menu" aria-label="Main navigation">
        <button
          id="menu-toggle"
          type="button"
          className="menu-toggle"
          onClick={() => setOpenMenu((current) => !current)}
          aria-label={openMenu ? 'Close menu' : 'Open menu'}
          aria-expanded={openMenu}
          aria-controls="mobile-menu"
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
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        </button>

        <ul className="menu-list">
          <li><a href="/">Portfolio</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
    </header>
  )
}

export default Header
