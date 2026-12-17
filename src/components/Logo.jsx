// Wordmark de la marca: "Domi" en trazo de pincel, como en el logo de Instagram
export default function Logo({ size = 'sm' }) {
  return (
    <span className={`logo logo-${size}`}>
      <span className="logo-domi">Domi</span>
      <span className="logo-manieje">MANIEJE</span>
    </span>
  )
}
