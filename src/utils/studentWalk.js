// Анимация шага студента на первом экране (перенесена из старой версии сайта).
// Картинка студента разрезана на части (тело, рука, ноги), каждую двигаем через Web Animations API.
// Координаты заданы в системе исходного портрета 661 × 1120.

export function animateStudentWalk(scene, onDone) {
  const student = scene.querySelector('.hero__student')
  const arm = student.querySelector('.hero__student-arm')
  const backLeg = student.querySelector('.hero__student-leg--back')
  const frontLeg = student.querySelector('.hero__student-leg--front')
  const hip = { x: 291, y: 661 }
  const backFoot = { x: 103, y: 1110 }
  const frontFoot = { x: 547, y: 1101 }
  const distance = 350
  const timing = { duration: 3900, delay: 400, fill: 'both' }
  const strides = [
    { start: 0.02, end: 0.33, foot: backFoot, from: backFoot.x - distance, to: 26, lift: 25 },
    { start: 0.33, end: 0.7, foot: frontFoot, from: frontFoot.x - distance, to: frontFoot.x, lift: 32 },
    { start: 0.7, end: 0.95, foot: backFoot, from: 26, to: backFoot.x, lift: 12 },
  ]

  if (typeof student.animate !== 'function') {
    onDone()
    return () => {}
  }

  // Поворот и растяжение ноги, чтобы стопа встала в нужную точку
  function legTransform(foot, targetX, lift, bodyX, bodyY) {
    const baseX = foot.x - hip.x
    const baseY = foot.y - hip.y
    const plantedX = targetX - hip.x - bodyX
    const plantedY = foot.y - hip.y - bodyY - lift
    const angle = Math.atan2(plantedY, plantedX) - Math.atan2(baseY, baseX)
    const scale = Math.hypot(plantedX, plantedY) / Math.hypot(baseX, baseY)
    return `rotate(${angle}rad) scale(${scale})`
  }

  // Заранее считаем 120 кадров, чтобы браузер проигрывал их без JS на каждом кадре
  const tracks = { student: [], arm: [], backLeg: [], frontLeg: [] }
  const frameCount = 120
  for (let frame = 0; frame <= frameCount; frame += 1) {
    const progress = frame / frameCount
    let backX = backFoot.x - distance
    let frontX = frontFoot.x - distance
    let backLift = 0
    let frontLift = 0
    let armSwing = 0
    let bodyY = 0

    strides.forEach((stride, index) => {
      const phase = Math.min(1, Math.max(0, (progress - stride.start) / (stride.end - stride.start)))
      const blend = phase ** 3 * (10 + phase * (-15 + 6 * phase))
      const x = stride.from + (stride.to - stride.from) * blend
      const arc = Math.sin(Math.PI * phase) ** 2
      const lift = stride.lift * arc

      if (stride.foot === backFoot) {
        if (progress >= stride.start || index === 0) {
          backX = x
          backLift = lift
        }
      } else {
        frontX = x
        frontLift = lift
      }
      armSwing += arc * (index === 1 ? 8 : -6) * (1 - 0.65 * progress)
      bodyY -= arc * (6 - index * 2)
    })

    // Плавный старт и остановка
    const bodyX = -distance * (1 - progress ** 1.2) ** 1.65
    tracks.student.push({ transform: `translate(${(bodyX / 661) * 100 - 50}%, ${(bodyY / 1120) * 100}%)` })
    tracks.arm.push({ transform: `rotate(${armSwing}deg)` })
    tracks.backLeg.push({ transform: legTransform(backFoot, backX, backLift, bodyX, bodyY) })
    tracks.frontLeg.push({ transform: legTransform(frontFoot, frontX, frontLift, bodyX, bodyY) })
  }

  const animations = [
    student.animate(tracks.student, timing),
    arm.animate(tracks.arm, timing),
    backLeg.animate(tracks.backLeg, timing),
    frontLeg.animate(tracks.frontLeg, timing),
  ]

  let finished = false
  const settle = () => {
    if (finished) return
    finished = true
    animations.forEach((animation) => animation.cancel())
    onDone()
  }
  Promise.all(animations.map((animation) => animation.finished)).then(settle, settle)

  // Функция очистки: просто останавливает анимацию, НЕ помечая её завершённой.
  // Важно для React StrictMode: он запускает эффект дважды, и вторая попытка должна сыграть анимацию заново.
  return () => {
    finished = true
    animations.forEach((animation) => animation.cancel())
  }
}
