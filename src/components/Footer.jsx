function Footer({ perfil }) {
  return (
    <footer className="footer">
      <p>Vamos conversar?</p>
      <div className="contatos">
        <a href={perfil.github} target="_blank">GitHub</a>
        <a href={`mailto:${perfil.email}`}>E-mail</a>
      </div>
      <small>Feito com React + Vite por {perfil.nome}</small>
    </footer>
  )
}

export default Footer
