import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { X, ArrowRight } from 'lucide-react'

// One-off prompt on the public front page pointing visitors at the free Gap Check.
// Appears after ~20 seconds or once the visitor has scrolled half the page, whichever
// comes first. Dismissing it (or opening the Gap Check) hides it for 14 days, remembered
// in this browser's local storage only. No cookies, no personal data.

const KEY = 'humanora_gapcheck_popup_until'
const HIDE_DAYS = 14
const DELAY_MS = 20000
const LINK =
  '/gap-check?utm_source=website&utm_medium=popup&utm_campaign=home&utm_content=gap-check-popup'

function snoozed(): boolean {
  try {
    const until = Number(localStorage.getItem(KEY) || 0)
    return until > Date.now()
  } catch {
    return false
  }
}

function snooze() {
  try {
    localStorage.setItem(KEY, String(Date.now() + HIDE_DAYS * 24 * 60 * 60 * 1000))
  } catch {
    // Storage blocked: the prompt may show again next visit, which is acceptable.
  }
}

export function GapCheckPopup() {
  const [open, setOpen] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (snoozed()) return
    let done = false
    const show = () => {
      if (done) return
      done = true
      setOpen(true)
    }
    const timer = window.setTimeout(show, DELAY_MS)
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (max > 0 && window.scrollY / max >= 0.5) show()
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismiss()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  function dismiss() {
    snooze()
    setOpen(false)
  }

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy/60 px-4"
      onClick={dismiss}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="gapcheck-popup-title"
        className="relative w-full max-w-md rounded-2xl bg-white p-7 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          onClick={dismiss}
          aria-label="Close"
          className="absolute right-3 top-3 rounded-md p-1.5 text-muted hover:text-ink"
        >
          <X size={18} />
        </button>
        <p className="text-xs font-semibold uppercase tracking-wide text-accent">Free, no sign-up</p>
        <h2 id="gapcheck-popup-title" className="mt-2 font-serif text-2xl text-ink">
          Where are your psychosocial risk records thin?
        </h2>
        <p className="mt-3 text-sm text-muted">
          Our free Gap Check takes about three minutes. It compares your records against what WHS
          law expects in your state and shows where the gaps are. No credit card, and no email
          needed until you want your result.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Link
            to={LINK}
            onClick={snooze}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white hover:opacity-90"
          >
            Run the free Gap Check <ArrowRight size={16} />
          </Link>
          <button onClick={dismiss} className="text-sm text-muted hover:text-ink">
            Not now
          </button>
        </div>
      </div>
    </div>
  )
}
