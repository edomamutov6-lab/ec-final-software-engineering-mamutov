import { useId } from 'react'

function CatalogSearch({ label, value, onChange, count }) {
  const fieldId = useId()

  return (
    <div className="catalog-search">
      <div className="field">
        <label htmlFor={fieldId}>{label}</label>
        <input id={fieldId} type="search" value={value} onChange={(event) => onChange(event.target.value)} />
      </div>
      <p role="status">Найдено: {count}</p>
    </div>
  )
}

export default CatalogSearch
