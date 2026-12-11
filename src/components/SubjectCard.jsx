// Карточка предмета: «окно» с мини-иллюстрацией, название и описание.
// art выбирает рисунок; его же используют карточки проектов.

export function MiniArt({ art }) {
  switch (art) {
    case 'browser':
      return (
        <div className="subj__art subj__art--browser" aria-hidden="true">
          <div className="art-code">
            <p><em>&lt;h1&gt;</em>Привет<em>&lt;/h1&gt;</em></p>
            <p><em>&lt;button&gt;</em></p>
          </div>
          <div className="art-page">
            <span className="art-page__h"></span>
            <span className="art-page__l"></span>
            <span className="art-page__btn"></span>
          </div>
        </div>
      )
    case 'ide':
      return (
        <div className="subj__art subj__art--ide" aria-hidden="true">
          <p><em>class</em> Student {'{'}</p>
          <p>{'  '}<em>void</em> learn() {'{'}</p>
          <p>{'    '}skills.<strong>add</strong>(<u>"OOP"</u>);</p>
          <p>{'  }'}</p>
        </div>
      )
    case 'net':
      return (
        <div className="subj__art subj__art--net" aria-hidden="true">
          <span className="node">Сервер</span>
          <span className="link"><i></i></span>
          <span className="node node--hub">Роутер</span>
          <span className="link link--late"><i></i></span>
          <span className="node">Браузер</span>
        </div>
      )
    case 'term':
      return (
        <div className="subj__art subj__art--term" aria-hidden="true">
          <p><b>$</b> ls /home/student</p>
          <p className="t-dim">projects{'  '}notes{'  '}labs</p>
          <p><b>$</b> ps aux | grep java<span className="screen__caret"></span></p>
        </div>
      )
    case 'chat':
      return (
        <div className="subj__art subj__art--chat" aria-hidden="true">
          <span className="bubble bubble--me">Объясни этот код</span>
          <span className="bubble bubble--ai"><i></i><i></i><i></i></span>
        </div>
      )
    case 'board':
      return (
        <div className="subj__art subj__art--board" aria-hidden="true">
          <span className="board__f">O(n log n)</span>
          <span className="board__f board__f--2">2<sup>10</sup> = 1024</span>
          <span className="board__w">deploy → развернуть</span>
        </div>
      )
    default:
      return null
  }
}

function SubjectCard({ subject, isCurrent = false, isIn = true, onActivate, onLeave }) {
  return (
    <li
      className={`subj subj--${subject.id}${isCurrent ? ' is-current' : ''}${isIn ? ' is-in' : ''}`}
      onPointerEnter={onActivate}
      onPointerLeave={onLeave}
      onFocus={onActivate}
      onBlur={onLeave}
      tabIndex={onActivate ? 0 : undefined}
    >
      <div className="subj__bar" aria-hidden="true">
        <i></i><i></i><i></i><span>{subject.bar}</span>
      </div>
      <MiniArt art={subject.art} />
      <h3>{subject.title}</h3>
      <p>{subject.text}</p>
    </li>
  )
}

export default SubjectCard
