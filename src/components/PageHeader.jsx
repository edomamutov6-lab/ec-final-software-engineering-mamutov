// Шапка внутренней страницы: метка, заголовок h1 и короткое описание
function PageHeader({ eyebrow, title, lead, children }) {
  return (
    <section className="page-head">
      <div className="container">
        <div className="page-head__card">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1>{title}</h1>
          {lead && <p className="section__lead">{lead}</p>}
          {children}
        </div>
      </div>
    </section>
  )
}

export default PageHeader
