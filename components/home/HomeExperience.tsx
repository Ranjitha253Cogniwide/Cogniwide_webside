'use client'

/**
 * HomeExperience
 * -----------------------------------------------------------------------------
 * Presentation-only behaviour layer for the `/` route.
 *
 * It owns:
 *   - the `.cw-home` theme scope on <html> (removed on unmount, so no other
 *     route ever inherits the homepage theme)
 *   - the fixed ambient field: drifting glow blobs, a mouse-reactive dot grid
 *     and the cursor glow
 *   - scroll state for the shrinking navbar and blob parallax
 *   - staggered scroll reveals and count-up statistics
 *   - delegated micro-interactions: button ripple, magnetic pull, 3D card tilt
 *
 * It renders no copy of its own and never mutates any text permanently —
 * count-up restores the element's exact original string when it finishes.
 */

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

/* -------------------------------------------------------------------------- */
/* helpers                                                                     */
/* -------------------------------------------------------------------------- */

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

const isCoarsePointer = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: none), (pointer: coarse)').matches

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))

/* -------------------------------------------------------------------------- */
/* ambient field — blobs + reactive grid + cursor glow                         */
/* -------------------------------------------------------------------------- */

const AmbientField = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const glowRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (prefersReducedMotion() || isCoarsePointer()) return

    const canvas = canvasRef.current
    const glow = glowRef.current
    if (!canvas || !glow) return

    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    const SPACING = 46
    const INFLUENCE = 190

    let dpr = 1
    let w = 0
    let h = 0
    let cols = 0
    let rows = 0

    // Pointer, plus an eased follower so the grid and glow lag slightly.
    const pointer = { x: -9999, y: -9999 }
    const eased = { x: -9999, y: -9999 }
    let glowX = -9999
    let glowY = -9999
    let active = false

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      cols = Math.ceil(w / SPACING) + 1
      rows = Math.ceil(h / SPACING) + 1
    }

    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX
      pointer.y = e.clientY
      if (!active) {
        // Jump the followers on first entry so nothing sweeps in from 0,0.
        eased.x = pointer.x
        eased.y = pointer.y
        glowX = pointer.x
        glowY = pointer.y
        active = true
        glow.classList.add('is-on')
      }
    }

    const onLeave = () => {
      active = false
      pointer.x = -9999
      pointer.y = -9999
      glow.classList.remove('is-on')
    }

    let raf = 0
    let running = true

    const draw = () => {
      if (!running) return
      raf = requestAnimationFrame(draw)

      // Ease the followers toward the raw pointer.
      eased.x += (pointer.x - eased.x) * 0.09
      eased.y += (pointer.y - eased.y) * 0.09
      glowX += (pointer.x - glowX) * 0.14
      glowY += (pointer.y - glowY) * 0.14

      if (active) {
        glow.style.transform = `translate3d(${glowX}px, ${glowY}px, 0)`
      }

      ctx.clearRect(0, 0, w, h)

      const px = eased.x
      const py = eased.y

      for (let i = 0; i < cols; i++) {
        const baseX = i * SPACING
        // Cheap column reject: skip whole columns outside the influence radius.
        const colDx = baseX - px
        const nearColumn = colDx > -INFLUENCE && colDx < INFLUENCE

        for (let j = 0; j < rows; j++) {
          const baseY = j * SPACING

          let x = baseX
          let y = baseY
          let r = 1
          let alpha = 0.05

          if (nearColumn) {
            const dx = baseX - px
            const dy = baseY - py
            const dist = Math.hypot(dx, dy)

            if (dist < INFLUENCE) {
              // 0 at the edge of influence, 1 at the pointer.
              const f = 1 - dist / INFLUENCE
              const pull = f * f * 16
              const inv = dist || 1
              x = baseX - (dx / inv) * pull
              y = baseY - (dy / inv) * pull
              r = 1 + f * 2.1
              alpha = 0.05 + f * 0.55
            }
          }

          ctx.beginPath()
          ctx.arc(x, y, r, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(124, 255, 107, ${alpha})`
          ctx.fill()
        }
      }
    }

    const onVisibility = () => {
      if (document.hidden) {
        running = false
        cancelAnimationFrame(raf)
      } else if (!running) {
        running = true
        raf = requestAnimationFrame(draw)
      }
    }

    resize()
    raf = requestAnimationFrame(draw)

    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      running = false
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <div className="cw-ambient" aria-hidden="true">
      <div className="cw-blob cw-blob--a cw-parallax" data-cw-parallax="0.06" />
      <div className="cw-blob cw-blob--b cw-parallax" data-cw-parallax="-0.09" />
      <div className="cw-blob cw-blob--c cw-parallax" data-cw-parallax="0.13" />
      <canvas ref={canvasRef} className="cw-grid-canvas" />
      <div ref={glowRef} className="cw-cursor-glow" />
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* main                                                                        */
/* -------------------------------------------------------------------------- */

const HomeExperience = () => {
  const [mounted, setMounted] = useState(false)

  /* --- theme scope --------------------------------------------------------- */
  useEffect(() => {
    const root = document.documentElement
    root.classList.add('cw-home')
    setMounted(true)
    return () => {
      root.classList.remove('cw-home', 'cw-scrolled')
    }
  }, [])

  /* --- scroll: navbar state + blob parallax -------------------------------- */
  useEffect(() => {
    const root = document.documentElement
    const reduced = prefersReducedMotion()
    let ticking = false
    let scrolled = false

    const apply = () => {
      ticking = false
      const y = window.scrollY

      const next = y > 24
      if (next !== scrolled) {
        scrolled = next
        root.classList.toggle('cw-scrolled', next)
      }

      if (reduced) return
      document.querySelectorAll<HTMLElement>('[data-cw-parallax]').forEach((el) => {
        const rate = parseFloat(el.dataset.cwParallax || '0')
        el.style.setProperty('--cw-par', String(y * rate))
      })
    }

    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(apply)
    }

    apply()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* --- scroll reveal + count-up -------------------------------------------- */
  useEffect(() => {
    const reduced = prefersReducedMotion()

    /* Tag the shared CTA cards, which we theme from CSS rather than editing. */
    document
      .querySelectorAll<HTMLElement>('section.bg-\\[\\#F8FAFC\\] .grid > *')
      .forEach((el) => {
        if (!el.hasAttribute('data-cw-reveal')) el.setAttribute('data-cw-reveal', '')
        el.classList.add('cw-tilt')
      })

    /* Stagger siblings that reveal together. */
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>('[data-cw-reveal]')
    )

    const seen = new Map<Element, number>()
    targets.forEach((el) => {
      const parent = el.parentElement
      if (!parent) return
      const i = seen.get(parent) ?? 0
      seen.set(parent, i + 1)
      el.style.setProperty('--cw-delay', `${Math.min(i, 6) * 85}ms`)
    })

    if (reduced) {
      targets.forEach((el) => el.classList.add('cw-in', 'cw-settled'))
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const el = entry.target as HTMLElement
          el.classList.add('cw-in')
          window.setTimeout(() => el.classList.add('cw-settled'), 1400)
          revealObserver.unobserve(el)
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    )

    if (!reduced) targets.forEach((el) => revealObserver.observe(el))

    /* --- count-up ---------------------------------------------------------- */
    // Animates the numeric portion of an element's text and restores the exact
    // original string on completion, so the resting content is byte-identical.
    const countObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const el = entry.target as HTMLElement
          countObserver.unobserve(el)

          const original = el.textContent ?? ''
          // `[\s\S]` rather than the `s` flag — the project targets < ES2018.
          const match = original.match(/^(\D*?)([\d,]+(?:\.\d+)?)([\s\S]*)$/)
          if (!match) return

          const [, prefix, rawNumber, suffix] = match
          const target = parseFloat(rawNumber.replace(/,/g, ''))
          if (!isFinite(target)) return

          const decimals = (rawNumber.split('.')[1] || '').length
          const grouped = rawNumber.includes(',')
          const DURATION = 1500
          const start = performance.now()

          const format = (v: number) => {
            const fixed = v.toFixed(decimals)
            if (!grouped) return fixed
            const [int, dec] = fixed.split('.')
            const withCommas = int.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
            return dec ? `${withCommas}.${dec}` : withCommas
          }

          const step = (now: number) => {
            const t = clamp((now - start) / DURATION, 0, 1)
            // easeOutExpo — fast start, long settle.
            const e = t === 1 ? 1 : 1 - Math.pow(2, -10 * t)

            if (t < 1) {
              el.textContent = `${prefix}${format(target * e)}${suffix}`
              requestAnimationFrame(step)
            } else {
              el.textContent = original
            }
          }

          requestAnimationFrame(step)
        })
      },
      { threshold: 0.5 }
    )

    if (!reduced) {
      document
        .querySelectorAll<HTMLElement>('[data-cw-count]')
        .forEach((el) => countObserver.observe(el))
    }

    return () => {
      revealObserver.disconnect()
      countObserver.disconnect()
    }
  }, [])

  /* --- nav link underlines -------------------------------------------------- */
  useEffect(() => {
    const nav = document.querySelector('nav.fixed')
    if (!nav) return
    // Direct-child chain so only the top-level triggers are decorated — the
    // mega-menu links nested below them are left alone.
    const items = nav.querySelectorAll<HTMLElement>('.lg\\:block > .flex > div > button')
    items.forEach((el) => el.classList.add('cw-link-underline'))
    return () => items.forEach((el) => el.classList.remove('cw-link-underline'))
  }, [])

  /* --- delegated micro-interactions ---------------------------------------- */
  useEffect(() => {
    const reduced = prefersReducedMotion()
    const coarse = isCoarsePointer()

    /* Ripple on click — works on touch too, it is not a hover effect. */
    const onPointerDown = (e: PointerEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('.cw-btn')
      if (!target || reduced) return

      const rect = target.getBoundingClientRect()
      const size = Math.max(rect.width, rect.height)
      const ripple = document.createElement('span')
      ripple.className = 'cw-ripple'
      ripple.style.width = `${size}px`
      ripple.style.height = `${size}px`
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`
      ripple.addEventListener('animationend', () => ripple.remove(), { once: true })
      target.appendChild(ripple)
      // Belt-and-braces cleanup if the animation event never lands.
      window.setTimeout(() => ripple.remove(), 900)
    }

    document.addEventListener('pointerdown', onPointerDown)

    if (reduced || coarse) {
      return () => document.removeEventListener('pointerdown', onPointerDown)
    }

    /* Magnetic buttons + 3D card tilt, both driven from one pointermove. */
    let magnetEl: HTMLElement | null = null
    let magnetRect: DOMRect | null = null
    let tiltEl: HTMLElement | null = null
    let tiltRect: DOMRect | null = null

    // getBoundingClientRect() forces layout, so the rect is measured once when
    // the pointer enters an element and reused until the page scrolls or
    // resizes underneath it.
    const invalidateRects = () => {
      if (magnetEl) magnetRect = magnetEl.getBoundingClientRect()
      if (tiltEl) tiltRect = tiltEl.getBoundingClientRect()
    }
    window.addEventListener('scroll', invalidateRects, { passive: true })
    window.addEventListener('resize', invalidateRects)

    const releaseMagnet = () => {
      if (!magnetEl) return
      magnetEl.classList.remove('cw-magnetizing')
      magnetEl.style.setProperty('--cw-mag-x', '0px')
      magnetEl.style.setProperty('--cw-mag-y', '0px')
      magnetEl = null
      magnetRect = null
    }

    // `cw-tilting` carries an !important transform, so it has to be dropped
    // once the card has eased back to rest — otherwise it would keep
    // out-ranking Framer Motion's own inline transforms.
    const settleTimers = new WeakMap<HTMLElement, number>()

    const releaseTilt = () => {
      if (!tiltEl) return
      const el = tiltEl
      tiltEl = null
      tiltRect = null

      el.classList.remove('cw-tilt-live')
      el.style.setProperty('--cw-rx', '0deg')
      el.style.setProperty('--cw-ry', '0deg')
      el.style.setProperty('--cw-ty', '0px')
      el.style.setProperty('--cw-scale', '1')

      const pending = settleTimers.get(el)
      if (pending) window.clearTimeout(pending)
      settleTimers.set(
        el,
        window.setTimeout(() => {
          el.classList.remove('cw-tilting')
          el.style.removeProperty('will-change')
          settleTimers.delete(el)
        }, 560)
      )
    }

    const onMove = (e: PointerEvent) => {
      const el = e.target as HTMLElement | null

      /* --- magnetic --- */
      const magnet = el?.closest<HTMLElement>('[data-cw-magnetic]')
      if (magnet !== magnetEl) releaseMagnet()

      if (magnet) {
        if (magnet !== magnetEl) {
          magnetEl = magnet
          magnetRect = magnet.getBoundingClientRect()
          magnet.classList.add('cw-magnetizing')
        }
        const r = magnetRect as DOMRect
        const strength = parseFloat(magnet.dataset.cwMagnetic || '0.28')
        const dx = (e.clientX - (r.left + r.width / 2)) * strength
        const dy = (e.clientY - (r.top + r.height / 2)) * strength
        magnet.style.setProperty('--cw-mag-x', `${clamp(dx, -14, 14)}px`)
        magnet.style.setProperty('--cw-mag-y', `${clamp(dy, -10, 10)}px`)
      }

      /* --- tilt --- */
      const tilt = el?.closest<HTMLElement>('.cw-tilt')
      if (tilt !== tiltEl) releaseTilt()

      if (tilt) {
        const pending = settleTimers.get(tilt)
        if (pending) {
          window.clearTimeout(pending)
          settleTimers.delete(tilt)
        }
        if (tilt !== tiltEl || !tiltRect) {
          tiltEl = tilt
          tiltRect = tilt.getBoundingClientRect()
          tilt.classList.add('cw-tilting', 'cw-tilt-live')
        }
        const r = tiltRect
        const px = (e.clientX - r.left) / r.width
        const py = (e.clientY - r.top) / r.height
        const MAX = 6.5

        tilt.style.setProperty('--cw-ry', `${(px - 0.5) * 2 * MAX}deg`)
        tilt.style.setProperty('--cw-rx', `${(0.5 - py) * 2 * MAX}deg`)
        tilt.style.setProperty('--cw-ty', '-6px')
        tilt.style.setProperty('--cw-scale', '1.012')
        // Feeds the specular highlight in the CSS.
        tilt.style.setProperty('--cw-mx', `${px * 100}%`)
        tilt.style.setProperty('--cw-my', `${py * 100}%`)
      }
    }

    const onLeave = () => {
      releaseMagnet()
      releaseTilt()
    }

    document.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)

    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('scroll', invalidateRects)
      window.removeEventListener('resize', invalidateRects)
      releaseMagnet()
      releaseTilt()
    }
  }, [])

  if (!mounted) return null
  return createPortal(<AmbientField />, document.body)
}

export default HomeExperience
