import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { fetchPublicConfig } from '../lib/publicConfig'

const FALLBACK_CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL_FALLBACK || 'contact@linga.engineer'

const systemButtons = [
  { label: 'LGC Systems', link: 'https://lgcsystems.xyz', primary: true },
  {
    label: 'LGC Concept AI',
    link: 'https://concept-ai.lgcsystems.xyz',
  },
  {
    label: 'LGC LearnLogic CODE',
    link: 'https://learn-logic-code.lgcsystems.xyz',
  },
  {
    label: 'LGC Articulate DevLang',
    link: 'https://articulate-devlang.lgcsystems.xyz',
  }
  ,{
    label: 'Learn with Linga - Insights',
    link: 'https://learn-with-linga.lgcsystems.xyz',
  }
]

const baseProfileLinks = [
  { label: 'GitHub', link: 'https://github.com/lingarobotics', icon: '/images/github.webp' },
  {
    label: 'LinkedIn',
    link: 'https://www.linkedin.com/in/linga-robotics-conceptual-learner',
    icon: '/images/linkedin.webp',
  },
  {
    label: 'Hashnode',
    link: 'https://thoughts-of-linga.hashnode.dev/',
    icon: '/images/hashnode-icon.svg',
  },

  {
    label: 'Instagram',
    link: 'https://www.instagram.com/linga.engineer/',
    icon: '/images/instagram.webp',
  },

  {
    label: 'X',
    link: 'https://x.com/LingaRobotics',
    icon: '/images/x.webp',
  }
]

function Hero() {
  const [contactEmail, setContactEmail] = useState('')

  useEffect(() => {
    let mounted = true

    fetchPublicConfig().then((config) => {
      if (mounted) {
        const runtimeEmail = typeof config?.contactEmail === 'string' ? config.contactEmail.trim() : ''
        setContactEmail(runtimeEmail || FALLBACK_CONTACT_EMAIL)
      }
    })

    return () => {
      mounted = false
    }
  }, [])

  const profileLinks = useMemo(() => {
    const emailEntry = contactEmail
      ? [{ label: 'Email', link: `mailto:${contactEmail}`, icon: '/images/gmail.webp' }]
      : []

    return [...baseProfileLinks, ...emailEntry]
  }, [contactEmail])

  const serif = "font-[Georgia,'Times_New_Roman',serif]"
  const btnBase =
    'rounded-sm border px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a45f43]'
  const btnSecondary = `${btnBase} border-[#202a29]/20 bg-transparent text-[#202a29] hover:border-[#a45f43] hover:text-[#a45f43]`

  return (
    <section id="hero" className="mx-auto w-full max-w-6xl scroll-mt-20 bg-[#f4f2ec] px-4 pb-20 pt-12 sm:px-6 sm:pt-20 lg:pb-28">
      <div className="grid items-center gap-12 border-t border-[#202a29]/15 pt-10 lg:grid-cols-[1.35fr_0.85fr] lg:gap-16 lg:pt-14">
        <div className="flex flex-col justify-center">
          <div className="mb-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <div className="inline-flex w-fit items-center gap-3 border-b border-[#202a29]/15 pb-2">
              <img src="/images/lgc-logo.webp" alt="LGC Systems" className="h-6 w-auto" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#a45f43]">LGC Systems</span>
            </div>

            <div className="inline-flex w-fit items-center gap-3 border-b border-[#202a29]/15 pb-2">
              <img src="/images/fevicon-r-logic.svg" alt="Ramalingam Jayavelu" className="h-6 w-auto" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#202a29]/70">My Portfolio</span>
            </div>
          </div>
          <h1 className={`${serif} w-full text-[#202a29]`}>
            <span className="block">Ramalingam</span>{' '}
            <span className="block">Jayavelu</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base font-medium uppercase tracking-[0.14em] text-[#a45f43] sm:text-lg sm:tracking-[0.1em]">
            Final-year Engineering Student, Founder & Builder - LGC Systems
          </p>
          <p className={`${serif} mt-6 max-w-xl text-balance border-l-2 border-[#a45f43]/60 pl-5 text-xl italic leading-relaxed text-[#202a29]/75 sm:text-2xl`}>
            Learning requires investment in effort and time - not currency.
          </p>

          <div className="mt-12 flex flex-wrap items-center gap-3">
            {systemButtons.map((button) => (
              <a
                key={button.label}
                href={button.link}
                target="_blank"
                rel="noreferrer"
                className={
                  button.primary
                    ? `${btnBase} border-[#202a29] bg-[#202a29] text-[#f4f2ec] hover:border-[#a45f43] hover:bg-[#a45f43]`
                    : btnSecondary
                }
              >
                {button.label}
              </a>
            ))}
            <Link to="/quick-overview" className={`${btnBase} border-[#a45f43]/50 bg-[#a45f43]/10 text-[#8a4c33] hover:bg-[#a45f43] hover:text-[#f4f2ec]`}>
              Quick Overview
            </Link>
            <Link to="/resume" className={btnSecondary}>
              View Resume
            </Link>
            <a href="/resume.pdf" download="Ramalingam-Jayavelu-Resume.pdf" className={btnSecondary}>
              Download Resume
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-[#202a29]/15 pt-6 text-sm text-[#202a29]/70">
            {profileLinks.map((profile) => (
              <a
                key={profile.label}
                href={profile.link}
                target={profile.link.startsWith('mailto:') ? undefined : '_blank'}
                rel={profile.link.startsWith('mailto:') ? undefined : 'noreferrer'}
                className="hero-profile-link inline-flex min-h-11 items-center gap-2 border-2 px-3 py-2 text-sm font-semibold underline-offset-4 transition hover:-translate-y-0.5 hover:underline"
              >
                <img src={profile.icon} alt="" aria-hidden="true" className="h-4 w-4 object-contain" />
                {profile.label}
              </a>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-center lg:justify-end">
          <div className="relative w-full max-w-[26rem]">
            <div aria-hidden="true" className="absolute -bottom-4 -right-4 hidden h-full w-full border border-[#a45f43]/40 sm:block" />
            <img
              src="/images/ramalingam-portfolio.webp"
              alt="Ramalingam Jayavelu"
              className="relative h-80 w-full border border-[#202a29]/15 bg-[#ebe7dd] object-contain p-3 sm:h-96 lg:h-[30rem]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
