import Header from './components/Header'
import Apresentacao from './components/Apresentacao'
import SobreMim from './components/SobreMim'
import Habilidades from './components/Habilidades'
import Projetos from './components/Projetos'
import Footer from './components/Footer'
import { perfil, habilidades, sobreMim, projetos } from './dados'

function App() {
  return (
    <>
      <Header nome={perfil.nome} />
      <main>
        <Apresentacao perfil={perfil} />
        <SobreMim interesses={sobreMim.interesses} objetivos={sobreMim.objetivos} />
        <Habilidades lista={habilidades} />
        <Projetos lista={projetos} />
      </main>
      <Footer perfil={perfil} />
    </>
  )
}

export default App
