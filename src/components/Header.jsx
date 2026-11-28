function Header({ nome }) {
  return (
    <header className="header">
      <span className="logo">{nome}</span>
      <nav>
        <a href="#sobre">Sobre</a>
        <a href="#habilidades">Habilidades</a>
        <a href="#projetos">Projetos</a>
      </nav>
    </header>
  )
}

export default Header
