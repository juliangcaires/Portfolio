import { useState } from 'react'

const categorias = ['Todas', 'Front-end', 'Back-end', 'Ferramentas']

function Habilidades({ lista }) {
  // Guarda qual aba está selecionada. Começa em "Todas".
  const [categoriaAtiva, setCategoriaAtiva] = useState('Todas')

  // Se a aba for "Todas", mostra tudo. Senão, filtra pela categoria.
  const filtradas =
    categoriaAtiva === 'Todas'
      ? lista
      : lista.filter((hab) => hab.categoria === categoriaAtiva)

  return (
    <section id="habilidades">
      <h2 className="titulo-secao">Habilidades</h2>

      <div className="abas">
        {categorias.map((cat) => (
          <button
            key={cat}
            className={cat === categoriaAtiva ? 'aba ativa' : 'aba'}
            onClick={() => setCategoriaAtiva(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <ul className="habilidades-lista">
        {filtradas.map((hab) => (
          <li key={hab.nome}>{hab.nome}</li>
        ))}
      </ul>
    </section>
  )
}

export default Habilidades
