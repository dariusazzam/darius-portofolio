export function initModal() {
  initProjectModal()
  initExperienceModal()
}

function initProjectModal() {
  const overlay    = document.getElementById('modal-overlay')
  const closeBtn   = document.getElementById('modal-close')
  const liveSiteBtn= document.getElementById('modal-live-btn')
  const githubBtn  = document.getElementById('modal-github-btn')
  const iframeEl   = document.getElementById('modal-iframe')
  const loadingEl  = document.querySelector('.modal-iframe-loading')
  const titleEl    = document.getElementById('modal-title')
  const descEl     = document.getElementById('modal-desc')
  const urlEl      = document.getElementById('modal-url')

  if (!overlay) return

  document.querySelectorAll('.project-row').forEach((row) => {
    row.addEventListener('click', () => {
      openModal({
        title:       row.dataset.title,
        description: row.dataset.description,
        liveUrl:     row.dataset.liveUrl,
        githubUrl:   row.dataset.githubUrl,
      })
    })
  })

  function openModal(p) {
    if (titleEl)     titleEl.textContent = p.title
    if (descEl)      descEl.textContent  = p.description
    if (urlEl)       urlEl.textContent   = p.liveUrl
    if (liveSiteBtn) liveSiteBtn.href    = p.liveUrl
    if (githubBtn)   githubBtn.href      = p.githubUrl

    if (iframeEl) {
      iframeEl.src = ''
      iframeEl.style.opacity = '0'
      if (loadingEl) loadingEl.style.display = 'flex'
      iframeEl.onload = () => {
        if (loadingEl) loadingEl.style.display = 'none'
        if (typeof gsap !== 'undefined') {
          gsap.to(iframeEl, { opacity: 1, duration: 0.4, ease: 'power2.out' })
        } else {
          iframeEl.style.opacity = '1'
        }
      }
      iframeEl.src = p.liveUrl
    }

    overlay.classList.add('is-open')
    document.body.style.overflow = 'hidden'

    if (typeof gsap !== 'undefined') {
      gsap.fromTo(overlay.querySelector('.modal-window'),
        { y: 24, opacity: 0 },
        { y: 0,  opacity: 1, duration: 0.45, ease: 'expo.out' }
      )
    }
  }

  function closeModal() {
    const win = overlay.querySelector('.modal-window')
    const done = () => {
      overlay.classList.remove('is-open')
      document.body.style.overflow = ''
      if (iframeEl) iframeEl.src = ''
    }

    if (typeof gsap !== 'undefined') {
      gsap.to(win, { y: 16, opacity: 0, duration: 0.28, ease: 'power2.in', onComplete: done })
    } else {
      done()
    }
  }

  if (closeBtn) closeBtn.addEventListener('click', closeModal)
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal() })
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('is-open')) closeModal()
  })
}

function initExperienceModal() {
  const overlay     = document.getElementById('exp-modal-overlay')
  const closeBtn    = document.getElementById('exp-modal-close')
  const photoEl     = document.getElementById('exp-modal-photo')
  const placeholder = overlay ? overlay.querySelector('.exp-modal-photo-placeholder') : null
  const yearEl      = document.getElementById('exp-modal-year')
  const titleEl     = document.getElementById('exp-modal-title')
  const instEl      = document.getElementById('exp-modal-institution')
  const descEl      = document.getElementById('exp-modal-desc')
  const catEl       = document.getElementById('exp-modal-category')

  const sliderControls = document.getElementById('exp-slider-controls')
  const prevBtn        = document.getElementById('exp-slider-prev')
  const nextBtn        = document.getElementById('exp-slider-next')
  const counterEl      = document.getElementById('exp-slider-counter')

  let currentImages = []
  let currentIndex = 0

  if (!overlay) return

  document.querySelectorAll('.exp-row').forEach((row) => {
    row.addEventListener('click', () => {
      let imgs = []
      try {
        imgs = JSON.parse(row.dataset.images || '[]')
      } catch (err) {
        imgs = row.dataset.image ? [row.dataset.image] : []
      }

      openExpModal({
        year:        row.dataset.year,
        role:        row.dataset.role,
        institution: row.dataset.institution,
        location:    row.dataset.location,
        category:    row.dataset.category,
        description: row.dataset.description,
        images:      imgs,
      })
    })
  })

  function showSlide(index) {
    if (!currentImages || currentImages.length === 0) {
      if (photoEl) photoEl.style.display = 'none'
      if (placeholder) placeholder.style.display = 'flex'
      if (sliderControls) sliderControls.style.display = 'none'
      return
    }

    currentIndex = (index + currentImages.length) % currentImages.length
    const src = currentImages[currentIndex]

    if (photoEl && placeholder) {
      photoEl.src = src
      photoEl.style.display = 'block'
      placeholder.style.display = 'none'
      photoEl.onerror = () => {
        photoEl.style.display = 'none'
        placeholder.style.display = 'flex'
      }
    }

    if (sliderControls && counterEl) {
      if (currentImages.length > 1) {
        sliderControls.style.display = 'flex'
        const cur = String(currentIndex + 1).padStart(2, '0')
        const total = String(currentImages.length).padStart(2, '0')
        counterEl.textContent = `${cur} / ${total}`
      } else {
        sliderControls.style.display = 'none'
      }
    }
  }

  function openExpModal(e) {
    if (yearEl)  yearEl.textContent = e.year
    if (titleEl) titleEl.textContent = e.role
    if (instEl)  instEl.textContent = `${e.institution} // ${e.location}`
    if (descEl)  descEl.textContent = e.description
    if (catEl)   catEl.textContent  = e.category

    currentImages = Array.isArray(e.images) ? e.images : (e.images ? [e.images] : [])
    showSlide(0)

    overlay.classList.add('is-open')
    document.body.style.overflow = 'hidden'

    if (typeof gsap !== 'undefined') {
      gsap.fromTo(overlay.querySelector('.modal-window'),
        { y: 24, opacity: 0 },
        { y: 0,  opacity: 1, duration: 0.45, ease: 'expo.out' }
      )
    }
  }

  if (prevBtn) prevBtn.addEventListener('click', (ev) => { ev.stopPropagation(); showSlide(currentIndex - 1) })
  if (nextBtn) nextBtn.addEventListener('click', (ev) => { ev.stopPropagation(); showSlide(currentIndex + 1) })

  function closeModal() {
    const win = overlay.querySelector('.modal-window')
    const done = () => {
      overlay.classList.remove('is-open')
      document.body.style.overflow = ''
      currentImages = []
    }

    if (typeof gsap !== 'undefined') {
      gsap.to(win, { y: 16, opacity: 0, duration: 0.28, ease: 'power2.in', onComplete: done })
    } else {
      done()
    }
  }

  if (closeBtn) closeBtn.addEventListener('click', closeModal)
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal() })
  document.addEventListener('keydown', (e) => {
    if (!overlay.classList.contains('is-open')) return
    if (e.key === 'Escape') closeModal()
    if (e.key === 'ArrowLeft') showSlide(currentIndex - 1)
    if (e.key === 'ArrowRight') showSlide(currentIndex + 1)
  })
}
