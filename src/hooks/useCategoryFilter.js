import { useSearchParams } from 'react-router-dom'

export default function useCategoryFilter(options) {
  const [params, setParams] = useSearchParams()
  const [all] = options
  const requested = params.get('category')
  const category = options.includes(requested) ? requested : all

  function selectCategory(next) {
    if (next === category) return
    const updated = new URLSearchParams(params)
    if (next === all) updated.delete('category')
    else updated.set('category', next)
    setParams(updated)
  }

  return [category, selectCategory]
}
