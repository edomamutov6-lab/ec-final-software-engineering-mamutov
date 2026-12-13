function normalize(text) {
  return text.toLocaleLowerCase('ru').replaceAll('ё', 'е')
}

export function matchesCatalogQuery(query, ...fields) {
  const words = normalize(query).trim().split(/\s+/).filter(Boolean)
  const text = normalize(fields.join(' '))
  return words.every((word) => text.includes(word))
}
