import { Section } from '@/components/Section'
import { ClosedButton } from './ClosedButton'
import { registrationHeading } from '@/data/registration.js'
import { site } from '@/data/site.js'
import { withBase } from '@/lib/base'

const headingClass =
  'mt-10 text-center text-[clamp(2.25rem,9vw,7rem)] leading-[0.95] font-black tracking-[-0.04em] text-fg uppercase md:mt-14'

/**
 * Register: a glass card with the DYMUN and school logos over a disabled button, and the
 * "registrations closed" heading beneath it.
 */
export function Register({ headingLevel = 2 }: { headingLevel?: 1 | 2 }) {
  const Heading = headingLevel === 1 ? 'h1' : 'h2'

  return (
    <Section id="register" tone="cream" labelledBy="register-title" className="border-t-0 pt-28 pb-24 md:pt-36 md:pb-36">
      <div className="flex flex-col items-center px-5 md:px-10">
        <div className="glass-stage">
          <div className="glass-card flex w-full flex-col items-center gap-8 rounded-3xl px-6 py-10 md:px-12 md:py-14">
            <div className="flex w-full flex-col items-center justify-center gap-6 sm:flex-row sm:gap-12">
              <img
                src={withBase(site.schoolLogoSrc)}
                alt="D Y Patil International School"
                className="h-24 w-auto object-contain md:h-32"
              />
              <span aria-hidden="true" className="h-px w-full max-w-64 bg-ink/60 sm:h-28 sm:w-px sm:max-w-none sm:bg-line" />
              <img src={withBase(site.munLogoSrc)} alt="DYMUN '26 emblem" className="h-24 w-auto object-contain md:h-32" />
            </div>
            <ClosedButton className="min-h-16 px-8 py-3 text-base md:min-h-20 md:px-16 md:text-lg" />
          </div>
        </div>

        <Heading id="register-title" className={headingClass}>
          {registrationHeading.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </Heading>
      </div>
    </Section>
  )
}
