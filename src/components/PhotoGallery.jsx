import { useRef, useState } from 'react'
import SectionHead from './SectionHead.jsx'

function PhotoGallery({ eyebrow, title, lead, photos }) {
  const dialog = useRef(null)
  const [selected, setSelected] = useState(null)
  const photo = photos[selected]

  const open = (index) => {
    setSelected(index)
    dialog.current.showModal()
  }

  const move = (direction) => {
    setSelected((current) => current === null ? null : (current + direction + photos.length) % photos.length)
  }

  function onViewerKey(event) {
    if (photos.length < 2 || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return
    event.preventDefault()
    move(event.key === 'ArrowRight' ? 1 : -1)
  }

  return (
    <>
      <SectionHead eyebrow={eyebrow} title={title} lead={lead} />
      <ul className="gallery">
        {photos.map((item, index) => (
          <li key={item.id} className="gallery__item">
            <button className="gallery__open" type="button" onClick={() => open(index)}>
              <img src={item.src} alt={item.alt} width="1200" height="800" loading="lazy" decoding="async" />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        className="gallery-viewer"
        ref={dialog}
        aria-label="Просмотр фотографий колледжа"
        onClose={() => setSelected(null)}
        onKeyDown={onViewerKey}
      >
        <form method="dialog" className="gallery-viewer__close">
          <button className="btn btn--secondary" type="submit">Закрыть</button>
        </form>
        {photo && (
          <figure className="gallery-viewer__photo">
            <img src={photo.src} alt="" />
            <figcaption aria-live="polite">{selected + 1} / {photos.length} · {photo.alt}</figcaption>
          </figure>
        )}
        {photos.length > 1 && (
          <div className="gallery-viewer__controls">
            <button className="btn btn--secondary" type="button" onClick={() => move(-1)}>Предыдущее</button>
            <button className="btn btn--secondary" type="button" onClick={() => move(1)}>Следующее</button>
          </div>
        )}
      </dialog>
    </>
  )
}

export default PhotoGallery
