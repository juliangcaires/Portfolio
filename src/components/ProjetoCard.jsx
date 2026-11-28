import { useState } from 'react'

function ProjetoCard({ titulo, resumo, detalhes, tecnologias, link }) {
  // Cada card tem o seu próprio estado: aberto ou fechado.
  const [aberto, setAberto] = useState(false)

  return (
    <article className="card">
      <h3>{titulo}</h3>
      <p>{resumo}</p>

      {/* Só mostra os detalhes quando "aberto" for true */}
      {aberto && (
        <div className="card-detalhes">
          <p>{detalhes}</p>
          <div className="tags">
            {tecnologias.map((tec) => (
              <span key={tec}>{tec}</span>
            ))}
          </div>
          <a href={link} target="_blank" rel="noreferrer">
            Ver no GitHub
          </a>
        </div>
      )}

      <button onClick={() => setAberto(!aberto)}>
        {aberto ? 'Esconder detalhes' : 'Ver detalhes'}
      </button>
    </article>
  )
}

export default ProjetoCard
