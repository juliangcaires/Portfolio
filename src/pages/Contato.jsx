import { useState } from 'react'
import { perfil } from '../dados'

function Contato() {
  // Um estado para cada campo do formulário
  const [nome, setNome] = useState('')
  const [mensagem, setMensagem] = useState('')

  function enviar(evento) {
    evento.preventDefault() // impede a página de recarregar

    // Abre o programa de e-mail já com o assunto e a mensagem preenchidos
    const assunto = `Contato pelo portfólio - ${nome}`
    window.location.href = `mailto:${perfil.email}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(mensagem)}`
  }

  return (
    <section>
      <h2 className="titulo-secao">Contato</h2>

      <div className="contato-links">
        <a href={perfil.github} target="_blank" rel="noreferrer">GitHub</a>
        <a href={`mailto:${perfil.email}`}>{perfil.email}</a>
      </div>

      <form className="formulario" onSubmit={enviar}>
        <label>
          Seu nome
          <input value={nome} onChange={(e) => setNome(e.target.value)} required />
        </label>
        <label>
          Mensagem
          <textarea
            rows="5"
            value={mensagem}
            onChange={(e) => setMensagem(e.target.value)}
            required
          />
        </label>
        <button type="submit">Enviar mensagem</button>
      </form>
    </section>
  )
}

export default Contato
