import { projects } from './src/data/projects.js'
import { experiences } from './src/data/experiences.js'
import {
  initCursor,
  initHeroAnimations,
  initScrollAnimations,
  initPreviewFloater,
  initMarqueeVelocity,
} from './src/scripts/animations.js'
import { initModal } from './src/scripts/modal.js'

function buildProjectRows() {
  const table    = document.querySelector('.projects-table')
  const countEl  = document.getElementById('works-count')
  if (!table) return

  if (countEl) {
    const n = String(projects.length).padStart(2, '0')
    countEl.textContent = `— ${n} PROJECTS`
  }

  projects.forEach((p) => {
    const row = document.createElement('div')
    row.className = 'project-row'
    row.dataset.title        = p.title
    row.dataset.description  = p.description
    row.dataset.liveUrl      = p.liveUrl
    row.dataset.githubUrl    = p.githubUrl
    row.dataset.previewColor = p.previewColor

    const wipe = document.createElement('div')
    wipe.className = 'project-row-wipe'
    row.appendChild(wipe)

    const inner = document.createElement('span')
    inner.className = 'project-row-inner'
    inner.style.cssText = 'display:contents'
    inner.innerHTML = `
      <span class="project-index">${p.index}</span>
      <span class="project-title">${p.title}</span>
      <span class="project-category">${p.category}</span>
      <span class="project-year">${p.year}</span>
    `
    row.appendChild(inner)
    table.appendChild(row)
  })
}

function buildExperienceRows() {
  const table = document.querySelector('.experience-table')
  if (!table) return

  experiences.forEach((e) => {
    const row = document.createElement('div')
    row.className = 'exp-row'
    row.dataset.year        = e.year
    row.dataset.role        = e.role
    row.dataset.institution = e.institution
    row.dataset.location    = e.location
    row.dataset.category    = e.category
    row.dataset.description = e.description
    row.dataset.images      = JSON.stringify(e.images || (e.image ? [e.image] : []))
    row.dataset.image       = (e.images && e.images.length > 0) ? e.images[0] : (e.image || '')

    const wipe = document.createElement('div')
    wipe.className = 'exp-row-wipe'
    row.appendChild(wipe)

    const inner = document.createElement('span')
    inner.style.cssText = 'display:contents'
    inner.innerHTML = `
      <span class="exp-index">${e.index}</span>
      <span class="exp-role">${e.role}</span>
      <span class="exp-institution">${e.institution}<br>${e.location}</span>
      <span class="exp-year">${e.year}</span>
    `
    row.appendChild(inner)
    table.appendChild(row)
  })
}

function init() {
  buildProjectRows()
  buildExperienceRows()

  if (typeof gsap !== 'undefined') {
    initCursor()
    initHeroAnimations()
    initScrollAnimations()
    initPreviewFloater()
    initMarqueeVelocity()
  }

  initModal()
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init)
} else {
  init()
}
