export default function SectionHeading({ label, title, accent, description, center = false, light = false }) {
  return (
    <div className={`section-heading ${center ? 'center' : ''}`}>
      {label && <span className="section-label">{label}</span>}
      <h2 className={`section-title ${light ? '!text-white' : ''}`}>
        {title} {accent && <span className="accent">{accent}</span>}
      </h2>
      {description && (
        <p className={`section-desc ${light ? '!text-white/75' : ''}`}>{description}</p>
      )}
    </div>
  )
}
