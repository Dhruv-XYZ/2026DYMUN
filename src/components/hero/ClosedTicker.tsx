import { registrationClosedLabel } from '@/data/registration.js'

/** Enough copies for one half of the track to be wider than a very wide screen. */
const COPIES = Array.from({ length: 12 }, (_, index) => index)

/**
 * The band under the navigation bar: "Registrations closed" in red, scrolling sideways
 * without end. The track holds two identical halves and slides by exactly one of them,
 * so the loop has no seam. It pauses under the pointer, and stands still with a single
 * centred line for people who ask for reduced motion. Screen readers hear it once.
 */
export function ClosedTicker() {
  return (
    <div className="group absolute inset-x-0 top-16 z-10 overflow-hidden bg-gold-light py-4 text-sm font-extrabold tracking-[0.12em] text-alert uppercase md:text-lg lg:top-[4.5rem]">
      <p className="sr-only motion-reduce:not-sr-only motion-reduce:text-center">{registrationClosedLabel}</p>
      <div
        aria-hidden="true"
        className="flex w-max animate-ticker group-hover:[animation-play-state:paused] motion-reduce:hidden"
      >
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0">
            {COPIES.map((copy) => (
              <span key={copy} className="flex items-center whitespace-nowrap">
                {registrationClosedLabel}
                <span className="mx-6 size-2 rounded-full bg-alert md:mx-10" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
