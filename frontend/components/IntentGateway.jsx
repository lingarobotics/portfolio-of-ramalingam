import { Link } from 'react-router-dom'

function IntentGateway({ isVisible, onChoose }) {
  return (
    <div
      className={`fixed inset-0 z-[190] flex items-start justify-center overflow-y-auto bg-[#171a17]/90 px-4 py-4 transition-opacity duration-500 sm:items-center sm:py-8 ${
        isVisible ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
      aria-hidden={!isVisible}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="intent-gateway-title"
        className="my-auto max-h-[calc(100dvh-2rem)] w-full max-w-3xl overflow-y-auto rounded-none border-4 border-[#171a17] bg-[#f7f5eb] p-5 text-[#171a17] shadow-[12px_12px_0_#c8ff00] sm:max-h-none sm:p-12"
      >
        <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#171a17] bg-[#c8ff00] px-2 py-1">A place to begin</p>
        <h1 id="intent-gateway-title" className="mt-3 font-black uppercase tracking-[-0.06em] text-3xl sm:text-5xl">
          What brings you here?
        </h1>
        <p className="mt-4 max-w-2xl leading-relaxed text-[#3c433d]">
          Choose the starting point that fits your time and curiosity. Both paths lead through the same work, curated differently for the way you want to explore it. You can always switch paths later.
        </p>
        <div className="mt-6 grid gap-4 md:mt-8 md:grid-cols-2">
          <Link
            to="/quick-overview"
            onClick={() => onChoose('professional')}
            className="group min-h-0 rounded-none border-2 border-[#171a17] bg-white p-4 text-[#171a17] shadow-[5px_5px_0_#171a17] transition duration-300 hover:-translate-x-1 hover:-translate-y-1 hover:border-[#171a17] hover:bg-[#c8ff00] hover:shadow-[8px_8px_0_#171a17] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171a17] sm:min-h-44 sm:p-5"
          >
            <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#171a17] group-hover:text-[#171a17]">Professional evaluation</span>
            <span className="mt-3 block text-lg font-black uppercase tracking-tight group-hover:text-[#171a17] sm:text-2xl">I’m here for a professional evaluation</span>
            <span className="mt-3 block text-sm leading-relaxed text-[#3c433d] group-hover:text-[#171a17]">Review professionally curated, tailored information about me, my work, and the evidence behind it to support your evaluation.</span>
            <span className="mt-4 block text-sm font-semibold text-[#171a17] underline underline-offset-4 group-hover:text-[#171a17] sm:mt-5">Open quick overview →</span>
          </Link>

          <a
            href="#hero"
            onClick={() => onChoose('explore')}
            className="group min-h-0 rounded-none border-2 border-[#171a17] bg-white p-4 text-[#171a17] shadow-[5px_5px_0_#171a17] transition duration-300 hover:-translate-x-1 hover:-translate-y-1 hover:border-[#171a17] hover:bg-[#c8ff00] hover:shadow-[8px_8px_0_#171a17] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171a17] sm:min-h-44 sm:p-5"
          >
            <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#171a17] group-hover:text-[#171a17]">Open exploration</span>
            <span className="mt-3 block text-lg font-black uppercase tracking-tight group-hover:text-[#171a17] sm:text-2xl">I want to explore</span>
            <span className="mt-3 block text-sm leading-relaxed text-[#3c433d] group-hover:text-[#171a17]">Enter the complete portfolio of projects, ideas, learning, and experiments.</span>
            <span className="mt-4 block text-sm font-semibold text-[#171a17] underline underline-offset-4 group-hover:text-[#171a17] sm:mt-5">Explore the portfolio →</span>
          </a>
        </div>
      </section>
    </div>
  )
}

export default IntentGateway
