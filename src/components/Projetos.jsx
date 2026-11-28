import ProjetoCard from './ProjetoCard'

function Projetos({ lista }) {
  return (
    <section id="projetos">
      <h2 className="titulo-secao">Projetos</h2>
      <div className="projetos-grid">
        {lista.map((projeto) => (
          <ProjetoCard
            key={projeto.titulo}
            titulo={projeto.titulo}
            resumo={projeto.resumo}
            detalhes={projeto.detalhes}
            tecnologias={projeto.tecnologias}
            link={projeto.link}
          />
        ))}
      </div>
    </section>
  )
}

export default Projetos
