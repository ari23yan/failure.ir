import './BrandMark.css'

function BrandMark({ className = '', alt = '' }) {
  const image = (layer) => (
    <img
      className={`brand-mark__image${layer ? ` brand-mark__image--${layer}` : ''}`}
      src="/failure-logo.png"
      alt=""
      aria-hidden="true"
      draggable="false"
    />
  )

  return (
    <span
      className={`brand-mark brand-mark-trigger ${className}`.trim()}
      role={alt ? 'img' : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : 'true'}
    >
      {image('base')}
      <span className="brand-mark__piece brand-mark__piece--upper">{image('upper')}</span>
      <span className="brand-mark__piece brand-mark__piece--lower">{image('lower')}</span>
      <span className="brand-mark__piece brand-mark__piece--splinter-upper">{image('splinter-upper')}</span>
      <span className="brand-mark__piece brand-mark__piece--splinter-lower">{image('splinter-lower')}</span>
    </span>
  )
}

export default BrandMark
