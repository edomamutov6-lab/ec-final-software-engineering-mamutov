import SectionHead from './SectionHead.jsx'

// Фотогалерея: получает заголовок и список фото через props, выводит сеткой.
function PhotoGallery({ eyebrow, title, lead, photos }) {
  return (
    <>
      <SectionHead eyebrow={eyebrow} title={title} lead={lead} />
      <ul className="gallery">
        {photos.map((photo) => (
          <li key={photo.id} className="gallery__item">
            <img src={photo.src} alt={photo.alt} width="1200" height="800" loading="lazy" decoding="async" />
          </li>
        ))}
      </ul>
    </>
  )
}

export default PhotoGallery
