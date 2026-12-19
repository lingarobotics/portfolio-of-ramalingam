import { Link } from 'react-router-dom'

function IntentGateway({ isVisible, onChoose }) {
  return (
    <div
      className={`fixed inset-0 z-[190] flex items-start justify-center overflow-y-auto bg-[#202a29]/70 backdrop-blur-sm px-4 py-4 transition-opacity duration-500 sm:items-center sm:py-8 ${
        isVisible ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
      aria-hidden={!isVisible}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="intent-gateway-title"
        className="my-auto max-h-[calc(100dvh-2rem)] w-full max-w-3xl overflow-y-auto rounded-sm border border-[#202a29]/15 bg-[#f4f2ec] p-5 text-[#202a29] shadow-2xl shadow-[#202a29]/20 sm:max-h-none sm:p-12"
      >
        <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#a45f43]">A place to begin</p>
        <h1 id="intent-gateway-title" className="mt-3 font-[Georgia,'Times_New_Roman',serif] text-3xl font-normal tracking-tight sm:text-5xl">
          What brings you here?
        </h1>
        <p className="mt-4 max-w-2xl leading-relaxed text-[#202a29]/70">
          Choose the starting point that fits your time and curiosity. Both paths lead through the same work, curated differently for the way you want to explore it. You can always switch paths later.
        </p>
        <div className="mt-6 grid gap-4 md:mt-8 md:grid-cols-2">
          <Link
            to="/quick-overview"
            onClick={() => onChoose('professional')}
            className="group min-h-0 rounded-sm border border-[#202a29]/15 bg-[#faf9f5] p-4 text-[#202a29] transition duration-300 hover:border-[#a45f43] hover:bg-[#202a29] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a45f43] sm:min-h-44 sm:p-5"
          >
            <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#a45f43] group-hover:text-[#d9a58c]">Professional evaluation</span>
            <span className="mt-3 block font-[Georgia,'Times_New_Roman',serif] text-lg font-normal group-hover:text-white sm:text-2xl">I’m here for a professional evaluation</span>
            <span className="mt-3 block text-sm leading-relaxed text-[#202a29]/70 group-hover:text-white/80">Review professionally curated, tailored information about me, my work, and the evidence behind it to support your evaluation.</span>
            <span className="mt-4 block text-sm font-semibold text-[#a45f43] underline underline-offset-4 group-hover:text-white sm:mt-5">Open quick overview →</span>
          </Link>

          <a
            href="#hero"
            onClick={() => onChoose('explore')}
            className="group min-h-0 rounded-sm border border-[#202a29]/15 bg-[#faf9f5] p-4 text-[#202a29] transition duration-300 hover:border-[#a45f43] hover:bg-[#202a29] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a45f43] sm:min-h-44 sm:p-5"
          >
            <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#a45f43] group-hover:text-[#d9a58c]">Open exploration</span>
            <span className="mt-3 block font-[Georgia,'Times_New_Roman',serif] text-lg font-normal group-hover:text-white sm:text-2xl">I want to explore</span>
            <span className="mt-3 block text-sm leading-relaxed text-[#202a29]/70 group-hover:text-white/80">Enter the complete portfolio of projects, ideas, learning, and experiments.</span>
            <span className="mt-4 block text-sm font-semibold text-[#a45f43] underline underline-offset-4 group-hover:text-white sm:mt-5">Explore the portfolio →</span>
          </a>
        </div>
      </section>
    </div>
  )
}

export default IntentGateway