import { Link } from 'react-router-dom'

function Header() {
  return (
    <header>
      <h1>
        <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>Iracema Digital</Link>
      </h1>
      <nav>
        <Link to="/"><button>Início</button></Link>
        <Link to="/historia"><button>História</button></Link>
      </nav>
    </header>
  )
}

export default Header
