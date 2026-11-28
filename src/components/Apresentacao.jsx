function Apresentacao({ perfil }) {
  return (
    <section className="apresentacao">
      <img src={perfil.foto} alt={`Foto de ${perfil.nome}`} />
      <div>
        <p className="ola">Olá, eu sou</p>
        <h1>{perfil.nome}</h1>
        <h2>{perfil.titulo}</h2>
        <p>{perfil.descricao}</p>
      </div>
    </section>
  )
}

export default Apresentacao
