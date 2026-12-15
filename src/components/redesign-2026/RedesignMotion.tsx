'use client'

// Shared interaction layer for the 3 Dec 2026 redesigned pages (SEO,
// Growth marketing, Website design Karachi) -- ported from the approved
// Artifact preview's own motion script. Each page mounts one of these,
// scoped to its own root element, with no cross-page tab-switcher logic
// (each page here is a standalone route, not one of 3 panels in a demo).
//
// Targeting uses data-* attributes (data-rise, data-reveal, data-words,
// data-tone, data-count) rather than CSS-module class names, since a
// hashed module class isn't something this shared file can predict --
// only redesign-shared.module.css's own classes (.btn, .cta-orb, .marq,
// .rv, .tone-bg) are queried directly, because this file and every page
// component import that same module and so agree on its hashed names.

import { useEffect, useRef } from 'react'
import shared from './redesign-shared.module.css'

export default function RedesignMotion({ rootId }: { rootId: string }) {
  const toneRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = document.getElementById(rootId)
    if (!root) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const cleanups: (() => void)[] = []

    // ---- Word marquee: build the duplicated, seamless-looping track, plus
    // a pause/play control (the canvas's own wm-ctl accessibility affordance
    // for its infinite scroll animation). ----
    root.querySelectorAll<HTMLElement>(`.${shared.marq}`).forEach((m) => {
      const words = (m.dataset.words || '').split(',').filter(Boolean)
      if (!words.length) return
      const track = document.createElement('div')
      track.className = shared['marq-track']
      for (let rep = 0; rep < 2; rep++) {
        words.forEach((w) => {
          const span = document.createElement('span')
          span.textContent = w
          track.appendChild(span)
        })
      }
      m.appendChild(track)

      const ctl = document.createElement('div')
      ctl.className = shared['marq-ctl']
      const btn = document.createElement('button')
      btn.type = 'button'
      btn.className = shared['marq-btn']
      let paused = false
      const render = () => {
        btn.setAttribute('aria-pressed', String(paused))
        btn.innerHTML = `<span class="${shared['marq-btn-i']}">${paused ? '▶' : 'II'}</span>${paused ? 'Play animation' : 'Pause animation'}`
      }
      render()
      btn.addEventListener('click', () => {
        paused = !paused
        track.classList.toggle(shared['is-paused'], paused)
        render()
      })
      ctl.appendChild(btn)
      m.insertAdjacentElement('afterend', ctl)
    })

    // ---- Magnetic buttons ----
    if (fine && !reduce) {
      const magnetic = (e: PointerEvent) => {
        const el = e.currentTarget as HTMLElement
        const r = el.getBoundingClientRect()
        const x = (e.clientX - r.left - r.width / 2) * 0.25
        const y = (e.clientY - r.top - r.height / 2) * 0.35
        el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`
      }
      const reset = (e: PointerEvent) => { (e.currentTarget as HTMLElement).style.transform = '' }
      root.querySelectorAll<HTMLElement>(`.${shared.btn}, .${shared['cta-orb']}`).forEach((el) => {
        el.classList.add(shared.magnetic)
        el.addEventListener('pointermove', magnetic)
        el.addEventListener('pointerleave', reset)
        cleanups.push(() => { el.removeEventListener('pointermove', magnetic); el.removeEventListener('pointerleave', reset) })
      })
    }

    // ---- Scroll reveal: fade+rise, staggered by position among siblings ----
    if (!reduce) {
      const revealIo = new IntersectionObserver((ents) => {
        ents.forEach((e) => {
          if (!e.isIntersecting) return
          e.target.classList.add(shared.in)
          revealIo.unobserve(e.target)
        })
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })
      const parentIdx = new Map<Element, number>()
      root.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
        if (el.closest('[data-hero]')) return
        const kind = el.dataset.reveal === 'scale' ? 'rv-scale' : 'rv-up'
        const p = el.parentElement!
        const idx = parentIdx.get(p) || 0
        parentIdx.set(p, idx + 1)
        el.classList.add(shared.rv, shared[kind])
        el.style.setProperty('--rv-d', `${Math.min(idx, 6) * 70}ms`)
        revealIo.observe(el)
      })
      cleanups.push(() => revealIo.disconnect())
    }

    // ---- KPI count-up, once per element ----
    root.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
      const orig = el.textContent || ''
      const m = orig.match(/^(\D*)([\d,]+(?:\.\d+)?)([\s\S]*)$/)
      if (!m) return
      const target = parseFloat(m[2].replace(/,/g, ''))
      const dec = (m[2].split('.')[1] || '').length
      const comma = m[2].includes(',')
      const cio = new IntersectionObserver((ents) => {
        ents.forEach((e) => {
          if (!e.isIntersecting) return
          cio.unobserve(e.target)
          if (reduce) return
          const t0 = performance.now(); const dur = 1300
          const step = (t: number) => {
            const p = Math.min(1, (t - t0) / dur)
            const e2 = 1 - Math.pow(1 - p, 3)
            let val = (target * e2).toFixed(dec)
            if (comma) val = Number(val).toLocaleString('en-US')
            el.textContent = m[1] + val + m[3]
            if (p < 1) requestAnimationFrame(step); else el.textContent = orig
          }
          requestAnimationFrame(step)
        })
      }, { threshold: 0.4 })
      cio.observe(el)
      cleanups.push(() => cio.disconnect())
    })

    // ---- Hero staggered entrance, once on mount ----
    if (!reduce) {
      const hero = root.querySelector<HTMLElement>('[data-hero]')
      if (hero) {
        hero.removeAttribute('data-in')
        void hero.getBoundingClientRect()
        requestAnimationFrame(() => hero.setAttribute('data-in', ''))
      }
      // SEO-only: the hero line-chart draw-in.
      const chartSvg = root.querySelector<SVGSVGElement>('[data-draw-in]')
      if (chartSvg) {
        chartSvg.classList.remove('draw-in')
        void chartSvg.getBoundingClientRect()
        requestAnimationFrame(() => chartSvg.classList.add('draw-in'))
      }
    }

    // ---- Ambient scroll tint: each top-level section/wrap declares its
    // own colour via data-tone; the fixed overlay eases to whichever one
    // is crossing the middle of the viewport. ----
    const toneEl = toneRef.current
    if (toneEl && !reduce) {
      const toned = Array.from(root.querySelectorAll<HTMLElement>('[data-tone]'))
      if (toned.length) {
        let raf = 0
        const pick = () => {
          raf = 0
          const line = window.innerHeight * 0.5
          for (const s of toned) {
            const r = s.getBoundingClientRect()
            if (r.top <= line && r.bottom > line) { toneEl.style.backgroundColor = s.dataset.tone!; return }
          }
        }
        const onScroll = () => { if (!raf) raf = requestAnimationFrame(pick) }
        pick()
        window.addEventListener('scroll', onScroll, { passive: true })
        window.addEventListener('resize', onScroll)
        cleanups.push(() => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf) })
      }
    }

    // ---- FAQ accordion ----
    root.querySelectorAll<HTMLElement>('[data-faq]').forEach((panel) => {
      const items = panel.querySelectorAll<HTMLElement>('[data-faq-item]')
      items.forEach((item) => {
        const btn = item.querySelector('button')
        const onClick = () => {
          const open = item.getAttribute('data-open') === 'true'
          items.forEach((i) => i.setAttribute('data-open', 'false'))
          item.setAttribute('data-open', open ? 'false' : 'true')
        }
        btn?.addEventListener('click', onClick)
        cleanups.push(() => btn?.removeEventListener('click', onClick))
      })
    })

    return () => cleanups.forEach((c) => c())
  }, [rootId])

  return <div ref={toneRef} className={shared['tone-bg']} aria-hidden="true" />
}
