import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import TerminalLine from './TerminalLine'

const navLinks = [
  { label: 'Hero', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Thoughts', href: '#engineering-thoughts' },
  { label: 'Blogs', href: '/blogs', isRoute: true },
  { label: 'Learning Journey', href: '/learning-platforms', isRoute: true },
  { label: 'Projects', href: '#products' },
  { label: 'Skills', href: '#skills' },
  { label: 'Learning', href: '#learning-sources' },
  { label: 'Contact', href: '#lets-connect' },
]

const proofLinks = [
  { label: 'LGC Concept AI Proof', to: '/lgc-concept-ai-proof' },
  { label: 'AI Learning Proof', to: '/ai-learning-proof' },
  { label: 'GitHub Proof', to: '/github-workflow-proof' },
  { label: 'UI Answer Proof', to: '/ui-answer-evolution' },
]

const eventLinks = [
  { label: 'Event I Conducted', to: '/events-conducted' },
  { label: 'Events I participated', to: '/meetups' },
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isTerminalOpen, setIsTerminalOpen] = useState(false)
  const { pathname } = useLocation()
  const isHomePage = pathname === '/'

  const closeMenu = () => setIsOpen(false)
  const closeTerminal = () => setIsTerminalOpen(false)

  return (
    <header className="sticky top-0 z-50 overflow-visible border-b border-[#202a29]/15 bg-[#f4f2ec]/95 backdrop-blur">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-4 py-3 sm:px-6 2xl:max-w-[96rem]">
        <Link to="/" className="flex items-center gap-4 text-xs font-semibold tracking-[0.24em] font-[Georgia,'Times_New_Roman',serif] text-[#202a29] transition hover:opacity-80">
          <img
            src="/images/fevicon-r-logic.svg"
            alt="Portfolio R svg"
            className="h-8 w-auto rounded-sm border border-[#202a29]/15 bg-white p-1"
          />
          <span className="hidden sm:inline">RAMALINGAM JAYAVELU</span>
        </Link>

        {isHomePage ? (
          <div className="flex items-center gap-2">
            <ul className="hidden items-center gap-4 text-sm text-[#202a29]/75 2xl:flex">
              {navLinks.map((item) => (
                <li key={item.label}>
                  {item.isRoute ? (
                    <Link
                      to={item.href}
                      className="transition duration-300 hover:text-[#a45f43] hover:underline"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      className="transition duration-300 hover:text-[#a45f43] hover:underline"
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
              <li>
                <Link to="/youtube-learning" className="transition duration-300 hover:text-[#a45f43] hover:underline">
                  YouTube Learn
                </Link>
              </li>
              <li>
                <Link to="/quick-overview" className="transition duration-300 hover:text-[#a45f43] hover:underline">
                  Quick Overview
                </Link>
              </li>
              <li className="relative">
                <details className="group">
                  <summary className="list-none cursor-pointer select-none rounded-sm border border-transparent px-2 py-1 transition hover:border-[#a45f43] hover:text-[#a45f43]">
                    Events
                  </summary>
                  <div className="absolute right-0 z-50 mt-2 w-60 rounded-sm border border-[#202a29]/15 bg-white p-2">
                    {eventLinks.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="block rounded-sm px-3 py-2 text-sm text-[#202a29] transition hover:bg-[#ebe7dd]"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </details>
              </li>
              <li className="relative">
                <details className="group">
                  <summary className="list-none cursor-pointer select-none rounded-sm border border-transparent px-2 py-1 transition hover:border-[#a45f43] hover:text-[#a45f43]">
                    Proofs
                  </summary>
                  <div className="absolute right-0 z-50 mt-2 w-56 rounded-sm border border-[#202a29]/15 bg-white p-2">
                    {proofLinks.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="block rounded-sm px-3 py-2 text-sm text-[#202a29] transition hover:bg-[#ebe7dd]"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </details>
              </li>
            </ul>

            <button
              type="button"
              aria-label="Open terminal navigation"
              aria-expanded={isTerminalOpen}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[#202a29]/15 bg-white px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#202a29] transition hover:bg-[#ebe7dd]"
              onClick={() => {
                setIsOpen(false)
                setIsTerminalOpen((previous) => !previous)
              }}
            >
              <span aria-hidden="true" className="text-sm leading-none">⌨</span>
              <span className="hidden sm:inline">Terminal</span>
            </button>

            <button
              type="button"
              aria-label="Toggle navigation"
              aria-expanded={isOpen}
              aria-controls="mobile-nav-menu"
              className="rounded-sm border border-[#202a29]/15 p-2 text-[#202a29] transition hover:bg-[#ebe7dd] 2xl:hidden"
              onClick={() => {
                setIsTerminalOpen(false)
                setIsOpen((previous) => !previous)
              }}
            >
              <span className="block h-0.5 w-5 bg-current" />
              <span className="mt-1.5 block h-0.5 w-5 bg-current" />
              <span className="mt-1.5 block h-0.5 w-5 bg-current" />
            </button>
          </div>
        ) : (
          <Link
            to="/"
            className="hidden rounded-sm border border-[#202a29]/15 px-3 py-2 text-sm font-medium text-[#202a29] transition hover:bg-[#ebe7dd] lg:inline-flex"
          >
            Back to Portfolio
          </Link>
        )}
      </nav>

      <TerminalLine
        isOpen={isTerminalOpen && isHomePage}
        onClose={closeTerminal}
      />

      {isOpen && isHomePage ? (
        <div id="mobile-nav-menu" className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain border-t border-[#202a29]/15 bg-[#f4f2ec] px-4 py-3 2xl:hidden">
          <ul className="grid gap-2 text-sm text-[#202a29]">
            {navLinks.map((item) => (
              <li key={item.label}>
                {item.isRoute ? (
                  <Link
                    to={item.href}
                    className="block rounded-sm px-2 py-2 transition hover:bg-[#ebe7dd]"
                    onClick={closeMenu}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    href={item.href}
                    className="block rounded-sm px-2 py-2 transition hover:bg-[#ebe7dd]"
                    onClick={closeMenu}
                  >
                    {item.label}
                  </a>
                )}
              </li>
            ))}
            <li>
              <Link
                to="/youtube-learning"
                className="block rounded-sm px-2 py-2 transition hover:bg-[#ebe7dd]"
                onClick={closeMenu}
              >
                YouTube Learn
              </Link>
            </li>
            <li>
              <Link
                to="/quick-overview"
                className="block rounded-sm px-2 py-2 transition hover:bg-[#ebe7dd]"
                onClick={closeMenu}
              >
                Quick Overview
              </Link>
            </li>
            <li className="mt-1 px-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#a45f43]">Events</li>
            {eventLinks.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="block rounded-sm px-2 py-2 transition hover:bg-[#ebe7dd]"
                  onClick={closeMenu}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="mt-1 px-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#a45f43]">Proof Pages</li>
            {proofLinks.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="block rounded-sm px-2 py-2 transition hover:bg-[#ebe7dd]"
                  onClick={closeMenu}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </header>
  )
}

export default Navbar
