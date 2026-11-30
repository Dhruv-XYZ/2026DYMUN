import { registrationClosedLabel } from '@/data/registration.js'
import { cn } from '@/lib/utils'

/** The register button while registrations are closed: grey, disabled, and with no link. */
export function ClosedButton({ label = registrationClosedLabel, className }: { label?: string; className?: string }) {
  return (
    <button
      type="button"
      disabled
      className={cn(
        'inline-flex cursor-not-allowed items-center justify-center rounded-full bg-disabled font-semibold tracking-[0.04em] text-disabled-text uppercase',
        className,
      )}
    >
      {label}
    </button>
  )
}
