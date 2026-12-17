// Logo oficial de la marca (PNG con fondo transparente, pensado para fondo oscuro).
// La versión en alta resolución está en marca/logo-domi-manieje-alta.png
const SRC = `${import.meta.env.BASE_URL}logo-domi-manieje.png`

export default function Logo({ size = 'sm' }) {
  return <img src={SRC} alt="Domi Manieje" width="480" height="337" className={`logo logo-${size}`} decoding="async" />
}
