import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Inicio from './pages/Inicio'
import PaginaProjetos from './pages/PaginaProjetos'
import Contato from './pages/Contato'
import NaoEncontrada from './pages/NaoEncontrada'
import { perfil } from './dados'

function App() {
  return (
    <>
      {/* Header e Footer aparecem em todas as páginas */}
      <Header nome={perfil.nome} />
      <main>
        {/* Cada Route liga um caminho da URL a uma página */}
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/projetos" element={<PaginaProjetos />} />
          <Route path="/contato" element={<Contato />} />
          <Route path="*" element={<NaoEncontrada />} />
        </Routes>
      </main>
      <Footer perfil={perfil} />
    </>
  )
}

export default App
