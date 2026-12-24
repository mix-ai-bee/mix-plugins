await (async (start, step, cols, rows) => {
  const video = document.querySelector('video.html5-main-video') || document.querySelector('video')
  if (!video || !video.videoWidth) return 'видео не загрузилось'
  if (document.querySelector('.ad-showing')) return 'идёт реклама, подожди и повтори'

  video.pause()
  document.getElementById('frame-sheet')?.remove()

  const canvas = document.createElement('canvas')
  canvas.id = 'frame-sheet'
  canvas.width = document.documentElement.clientWidth * devicePixelRatio
  canvas.height = innerHeight * devicePixelRatio
  canvas.style.cssText = `position:fixed;inset:0;width:${document.documentElement.clientWidth}px;height:100vh;z-index:2147483647;background:#000`
  document.body.append(canvas)

  const ctx = canvas.getContext('2d')
  const cellW = canvas.width / cols
  const cellH = canvas.height / rows
  const scale = Math.min(cellW / video.videoWidth, cellH / video.videoHeight)
  const w = video.videoWidth * scale
  const h = video.videoHeight * scale
  const fontSize = Math.max(11, Math.round(h / 7))
  ctx.font = `bold ${fontSize}px sans-serif`
  ctx.textBaseline = 'top'

  const seek = t => new Promise(done => {
    const timer = setTimeout(() => done(false), 4000)
    video.addEventListener('seeked', () => {
      clearTimeout(timer)
      // без паузы на canvas иногда попадает прошлый кадр
      setTimeout(() => done(true), 60)
    }, { once: true })
    video.currentTime = t
  })

  const began = Date.now()
  let drawn = 0
  let next = start
  for (let i = 0; i < cols * rows; i++) {
    const t = start + i * step
    // у javascript_tool есть лимит времени, поэтому лист может выйти неполным
    if (t >= video.duration || Date.now() - began > 20000) break
    const ok = await seek(t)
    // реклама посреди ролика подменяет само видео
    if (document.querySelector('.ad-showing')) return { drawn, next: t, ad: true }
    const x = (i % cols) * cellW
    const y = Math.floor(i / cols) * cellH
    if (ok) ctx.drawImage(video, x, y, w, h)

    const label = `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}${ok ? '' : ' ?'}`
    ctx.fillStyle = '#000'
    ctx.fillRect(x, y, ctx.measureText(label).width + 6, fontSize + 4)
    ctx.fillStyle = '#ff0'
    ctx.fillText(label, x + 3, y + 2)
    drawn++
    next = t + step
  }
  return { drawn, next, duration: Math.round(video.duration) }
})(0, 1, 5, 8)
