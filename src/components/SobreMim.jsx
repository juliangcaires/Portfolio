function SobreMim({ interesses, objetivos }) {
  return (
    <section id="sobre">
      <h2 className="titulo-secao">Sobre mim</h2>
      <div className="sobre-grid">
        <div className="caixa">
          <h3>Interesses</h3>
          <p>{interesses}</p>
        </div>
        <div className="caixa">
          <h3>Objetivos</h3>
          <p>{objetivos}</p>
        </div>
      </div>
    </section>
  )
}

export default SobreMim
