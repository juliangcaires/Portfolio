import Apresentacao from '../components/Apresentacao'
import SobreMim from '../components/SobreMim'
import Habilidades from '../components/Habilidades'
import { perfil, habilidades, sobreMim } from '../dados'

function Inicio() {
  return (
    <>
      <Apresentacao perfil={perfil} />
      <SobreMim interesses={sobreMim.interesses} objetivos={sobreMim.objetivos} />
      <Habilidades lista={habilidades} />
    </>
  )
}

export default Inicio
