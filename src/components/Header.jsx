import { Link, NavLink } from 'react-router-dom'

function Header({ nome }) {
  return (
    <header className="header">
      <Link to="/" className="logo">
        {nome}
      </Link>
      {/* NavLink troca de página sem recarregar e marca o link ativo */}
      <nav>
        <NavLink to="/">Início</NavLink>
        <NavLink to="/projetos">Projetos</NavLink>
        <NavLink to="/contato">Contato</NavLink>
      </nav>
    </header>
  )
}

export default Header
