import { Link } from 'react-router-dom'

function NaoEncontrada() {
  return (
    <section className="nao-encontrada">
      <h2 className="titulo-secao">Página não encontrada</h2>
      <p>Essa página não existe.</p>
      <Link to="/">Voltar para o início</Link>
    </section>
  )
}

export default NaoEncontrada
