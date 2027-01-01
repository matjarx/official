'use client'

// New Year sale popup (Jan 2027 campaign), ported from the approved design
// canvas (NewYearPopup.dc.html / NewYearPopupPhone.dc.html). One responsive
// component (desktop modal / mobile bottom sheet), separate from the
// CMS-driven SitePopup -- this is a one-off hardcoded campaign, not an
// admin-configurable announcement. END_DATE below is a placeholder; confirm
// the real cutoff before this ships.

import { useEffect, useState } from 'react'
import styles from './NewYearSalePopup.module.css'

const STORAGE_KEY = 'matjarx-newyear-popup-dismissed'
const FREQUENCY_DAYS = 3
const END_DATE = new Date('2027-01-15T23:59:59+05:00')

const SPARKLES = [
  { left: 45.1, top: 61.6, d: 0.4 }, { left: 64.9, top: 78.6, d: 2.8 }, { left: 69.0, top: 66.9, d: 2.89 },
  { left: 38.9, top: 32.9, d: 2.97 }, { left: 9.0, top: 33.8, d: 2.23 }, { left: 91.6, top: 74.0, d: 0.56 },
  { left: 78.0, top: 22.7, d: 1.58 }, { left: 60.7, top: 90.6, d: 0.67 }, { left: 35.8, top: 30.4, d: 0.89 },
  { left: 18.5, top: 38.9, d: 0.8 }, { left: 27.6, top: 77.1, d: 0.33 }, { left: 46.4, top: 6.7, d: 0.17 },
  { left: 82.8, top: 72.8, d: 2.79 }, { left: 13.4, top: 72.2, d: 0.89 }, { left: 77.2, top: 53.4, d: 1.3 },
  { left: 61.2, top: 26.0, d: 1.6 }, { left: 82.1, top: 60.4, d: 2.26 }, { left: 93.8, top: 14.0, d: 2.32 },
  { left: 93.2, top: 51.0, d: 1.01 }, { left: 63.0, top: 12.8, d: 2.27 }, { left: 72.8, top: 5.2, d: 1.6 },
  { left: 49.4, top: 68.1, d: 1.28 }, { left: 11.0, top: 5.0, d: 0.84 }, { left: 12.0, top: 18.9, d: 1.83 },
  { left: 86.2, top: 18.7, d: 1.68 }, { left: 48.7, top: 60.4, d: 2.88 },
]
const FIREWORKS = [
  { left: 22, top: 24, s: 120, d: 0, c: '#E6C873' },
  { left: 74, top: 16, s: 90, d: 0.9, c: '#F4F2AE' },
  { left: 60, top: 46, s: 70, d: 1.7, c: '#ffffff' },
  { left: 14, top: 58, s: 60, d: 2.3, c: '#F4F2AE' },
]
const CONFETTI = [
  { left: 64.3, d: 4.21, t: 8.83, x: -18, rot: 330, bg: '#ffffff', w: 6, h: 10 },
  { left: 82.1, d: 2.42, t: 5.99, x: -16, rot: 526, bg: '#E6C873', w: 8, h: 10 },
  { left: 76.4, d: 4.44, t: 7.63, x: 30, rot: 529, bg: '#c9a227', w: 6, h: 8 },
  { left: 60.8, d: 2.03, t: 7.60, x: 12, rot: 250, bg: '#c9a227', w: 6, h: 12 },
  { left: 78.4, d: 0.23, t: 7.72, x: -25, rot: -277, bg: '#ffffff', w: 8, h: 8 },
  { left: 18.6, d: 5.81, t: 5.06, x: 17, rot: -493, bg: '#c9a227', w: 5, h: 10 },
  { left: 97.7, d: 5.23, t: 6.87, x: -29, rot: 335, bg: '#F4F2AE', w: 6, h: 10 },
  { left: 86.4, d: 0.37, t: 6.00, x: -18, rot: -484, bg: '#E6C873', w: 6, h: 10 },
  { left: 75.3, d: 2.36, t: 7.54, x: -12, rot: 353, bg: '#c9a227', w: 6, h: 10 },
  { left: 51.3, d: 3.52, t: 8.63, x: -17, rot: -483, bg: '#E6C873', w: 5, h: 12 },
  { left: 7.5, d: 4.78, t: 6.18, x: 7, rot: 216, bg: '#c9a227', w: 6, h: 12 },
  { left: 46.2, d: 0.02, t: 8.58, x: 21, rot: 517, bg: '#F4F2AE', w: 5, h: 10 },
  { left: 20.4, d: 5.03, t: 6.32, x: -7, rot: 376, bg: '#E6C873', w: 5, h: 8 },
  { left: 83.8, d: 1.77, t: 5.55, x: -2, rot: -252, bg: '#F4F2AE', w: 8, h: 10 },
  { left: 84.2, d: 0.18, t: 6.96, x: -11, rot: -309, bg: '#c9a227', w: 6, h: 12 },
  { left: 21.5, d: 4.90, t: 5.60, x: 13, rot: 316, bg: '#E6C873', w: 6, h: 12 },
  { left: 61.1, d: 4.20, t: 5.98, x: -11, rot: 264, bg: '#E6C873', w: 6, h: 8 },
  { left: 37.9, d: 1.22, t: 8.01, x: 14, rot: 295, bg: '#c9a227', w: 5, h: 12 },
  { left: 59.4, d: 4.91, t: 6.78, x: -27, rot: -476, bg: '#F4F2AE', w: 5, h: 12 },
  { left: 35.6, d: 3.13, t: 7.91, x: 25, rot: -440, bg: '#ffffff', w: 5, h: 8 },
  { left: 59.1, d: 3.49, t: 7.93, x: -27, rot: 224, bg: '#c9a227', w: 8, h: 8 },
]

export default function NewYearSalePopup() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (Date.now() > END_DATE.getTime()) return
    let dismissedAt = 0
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (raw) dismissedAt = JSON.parse(raw).at || 0
    } catch {
      // storage unavailable -- treat as never dismissed
    }
    const daysSince = (Date.now() - dismissedAt) / 86_400_000
    if (dismissedAt && daysSince < FREQUENCY_DAYS) return
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(true)
  }, [])

  if (!open) return null

  function close() {
    setOpen(false)
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ at: Date.now() }))
    } catch {
      // storage unavailable -- the popup just won't remember the dismissal
    }
  }

  return (
    <div className={styles.nyp}>
      <div className={styles.ov} onClick={close}>
        <div
          className={styles.md}
          role="dialog"
          aria-modal="true"
          aria-labelledby="ny-title"
          onClick={(e) => e.stopPropagation()}
        >
          <button className={styles.x} onClick={close} aria-label="Close">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
          <div className={styles.art} aria-hidden="true">
            <span className={styles.grab} />
            {SPARKLES.map((s, i) => (
              <em key={i} style={{ left: `${s.left}%`, top: `${s.top}%`, ['--d' as string]: `${s.d}s` }} />
            ))}
            {FIREWORKS.map((f, i) => (
              <span
                key={i}
                className={styles.fw}
                style={{ left: `${f.left}%`, top: `${f.top}%`, ['--s' as string]: `${f.s}px`, ['--d' as string]: `${f.d}s`, ['--c' as string]: f.c }}
              >
                {Array.from({ length: 12 }, (_, j) => (
                  <i key={j} style={{ ['--r' as string]: `${j * 30}deg` }} />
                ))}
              </span>
            ))}
            <div className={styles.conf}>
              {CONFETTI.map((b, i) => (
                <b
                  key={i}
                  style={{
                    left: `${b.left}%`,
                    ['--d' as string]: `${b.d}s`,
                    ['--t' as string]: `${b.t}s`,
                    ['--x' as string]: `${b.x}px`,
                    ['--rot' as string]: `${b.rot}deg`,
                    background: b.bg,
                    width: b.w,
                    height: b.h,
                  }}
                />
              ))}
            </div>
            <span className={styles.tag}><span className={styles.dot} />New Year sale</span>
            <div className={styles.yr}>2027<small>Start the year online.</small></div>
          </div>
          <div className={styles.ct}>
            <div className={styles.eb}>MatjarX New Year offer</div>
            <h2 className={styles.hd} id="ny-title">Your website, live in <span>7&nbsp;days.</span></h2>
            <div className={styles.price}>
              <span className={styles.seal}>New Year price</span>
              <div>
                <div className={styles.lbl}>Website for</div>
                <div className={styles.amt}><small>Rs.</small>22,500</div>
              </div>
              <span className={styles.sep} />
              <div className={styles.side}>Done for you by<br />the MatjarX team</div>
            </div>
            <ul className={styles.pts}>
              <li>
                <span className={styles.ck}><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>
                <span><b>Live in 7 business days</b> once your details are provided</span>
              </li>
              <li>
                <span className={styles.ck}><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>
                <span>Design, development and hosting <b>by one team</b></span>
              </li>
            </ul>
            <div className={styles.ctas}>
              <a className={`${styles.btn} ${styles.primary}`} href="https://app.matjarx.com/signup" onClick={close}>
                Claim the New Year price
                <svg className={styles.icArrow} viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </a>
              <a className={`${styles.btn} ${styles.wa}`} href="https://wa.me/923033720953" target="_blank" rel="noopener" onClick={close}>
                <span className={styles.live} />
                <svg className={styles.icChat} viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" /></svg>
                Ask on WhatsApp
              </a>
            </div>
            <div className={styles.foot}>
              <span>Limited-time New Year offer.</span>
              <button className={styles.no} onClick={close}>No thanks, maybe later</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
