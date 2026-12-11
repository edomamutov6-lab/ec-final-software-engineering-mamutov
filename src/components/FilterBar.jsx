// Кнопки-фильтры по категории. Выбранная категория хранится у родителя (useState).
function FilterBar({ options, value, onChange, label = 'Фильтр по категории', counts }) {
  return (
    <div className="filter" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          className={`filter__btn${option === value ? ' is-active' : ''}`}
          aria-pressed={option === value}
          onClick={() => onChange(option)}
        >
          {option}
          {counts && <span className="filter__count">{counts[option] ?? 0}</span>}
        </button>
      ))}
    </div>
  )
}

export default FilterBar
