import '../styles/App.css'

const Header = ({ openMenu, setOpenMenu }) => {
  return (
    <header className={`header ${openMenu ? 'filter' : ''}`}>
      <div className="logo">
        <a href="/" className="a">
          Arturo Alvarez
        </a>
      </div>
      <nav className="menu">
        <button
          onClick={() => setOpenMenu(!openMenu)}
          aria-label={openMenu ? 'Close menu' : 'Open menu'}
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '7px' }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width="24" height="24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        </button>
        <ul className="menu-list">
          <li><a href="/" aria-label="Go to portfolio section">Portfolio</a></li>
          <li><a href="#about" aria-label="Go to about section">About</a></li>
          <li><a href="#contact" aria-label="Go to contact section">Contact</a></li>
        </ul>
      </nav>
    </header>
  )
}

export default Header
