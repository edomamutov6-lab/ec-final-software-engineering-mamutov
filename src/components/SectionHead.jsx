// Заголовок секции внутри страницы (h2). dark — для тёмных секций.
function SectionHead({ eyebrow, title, lead, dark = false }) {
  return (
    <div className="section__head">
      {eyebrow && <p className={`eyebrow${dark ? ' eyebrow--dark' : ''}`}>{eyebrow}</p>}
      <h2>{title}</h2>
      {lead && <p className="section__lead">{lead}</p>}
    </div>
  )
}

export default SectionHead
