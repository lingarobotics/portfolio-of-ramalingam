import { useEffect, useMemo, useRef, useState } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import AcademicPerformanceSummaryPage from './pages/AcademicPerformanceSummaryPage'
import AiLearningProofPage from './pages/AiLearningProofPage'
import BugsenseAiOverviewPage from './pages/BugsenseAiOverviewPage'
import EventsConductedPage from './pages/EventsConductedPage'
import GitHubWorkflowProofPage from './pages/GitHubWorkflowProofPage'
import LgcArticulateDevlangOverviewPage from './pages/LgcArticulateDevlangOverviewPage'
import LgcCodebaseInsightOverviewPage from './pages/LgcCodebaseInsightOverviewPage'
import LgcConceptAiOverviewPage from './pages/LgcConceptAiOverviewPage'
import LgcConceptAiProofPage from './pages/LgcConceptAiProofPage'
import LgcLearnlogicCodeOverviewPage from './pages/LgcLearnlogicCodeOverviewPage'
import LgcResultGridOverviewPage from './pages/LgcResultGridOverviewPage'
import LgcSystemsOverviewPage from './pages/LgcSystemsOverviewPage'
import MeetupsPage from './pages/MeetupsPage'
import RecruiterQuickOverviewPage from './pages/RecruiterQuickOverviewPage'
import UiAnswerEvolutionPage from './pages/UiAnswerEvolutionPage'
import LgcAcadOSOverviewPage from './pages/LgcAcadOSOverviewPage'
import LgcEcsOverviewPage from './pages/LgcECSOverviewPage'
import YouTubeLearningPage from './pages/YouTubeLearningPage'
import SplashScreen from './components/SplashScreen'
import EngineeringThoughtsPage from './pages/EngineeringThoughtsPage'
import EngineeringThoughtDetailPage from './pages/EngineeringThoughtDetailPage'
import BlogsPage from './pages/BlogsPage'
import BlogPage from './pages/BlogPage'
import LearningPlatformsPage from './pages/LearningPlatformsPage'
import LearningPlatformPage from './pages/LearningPlatformPage'
import LearningDomainPage from './pages/LearningDomainPage'
import LearningJourneyPage from './pages/LearningJourneyPage'
import LearningCertificatesPage from './pages/LearningCertificatesPage'
import CertificationPage from './pages/CertificationPage'
import CertificationMediaPage from './pages/CertificationMediaPage'
import ProfessionalCertificatesPage from './pages/professional-certificate/ProfessionalCertificatesPage'
import ProfessionalCertificatePage from './pages/professional-certificate/ProfessionalCertificatePage'
import ProfessionalCertificateJourneyPage from './pages/professional-certificate/ProfessionalCertificateJourneyPage'
import CourseLearningRecordPage from './pages/professional-certificate/CourseLearningRecordPage'
import ResumePage from './pages/ResumePage'
import IntentGateway from './components/IntentGateway'

const ambientGlyphs = ['</>', '{ }', '=>', '[]', '!=', '&&', '::', 'git', 'API', 'SQL', '0x', '101', 'null', 'async', 'commit']

function createAmbientTokens(pathname) {
  const firstSide = Math.random() < 0.5 ? 'left' : 'right'
  const sides = pathname === '/'
    ? [firstSide, firstSide === 'left' ? 'right' : 'left']
    : [firstSide]

  return sides.map((side, index) => ({
    side,
    top: Math.round(24 + Math.random() * 42),
    rotation: Math.random() < 0.5 ? -90 : 90,
    text: pathname === '/' && index === 0
      ? '</>'
      : Math.random() < 0.015
        ? 'linga.engineer'
        : ambientGlyphs[Math.floor(Math.random() * ambientGlyphs.length)],
  }))
}

function App() {
  const { pathname } = useLocation()
  const audioRef = useRef(null)
  const musicEnabledRef = useRef(true)

  const [isMusicEnabled, setIsMusicEnabled] = useState(true)
  const [isPlaying, setIsPlaying] = useState(false)
  const [showSplash, setShowSplash] = useState(false)
  const [isSplashFadingOut, setIsSplashFadingOut] = useState(false)
  const [intentChoice, setIntentChoice] = useState(() => sessionStorage.getItem('portfolio-intent-choice'))

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname])

  useEffect(() => {
    const audio = new Audio('/audio/backgroundbgm.mp3')
    audio.loop = true
    audio.volume = 0.18
    audio.preload = 'auto'
    audioRef.current = audio

    const tryPlay = async () => {
      if (!musicEnabledRef.current) {
        return
      }

      try {
        await audio.play()
        setIsPlaying(true)
      } catch {
        setIsPlaying(false)
      }
    }

    const unlockPlayback = () => {
      if (musicEnabledRef.current && audio.paused) {
        void tryPlay()
      }
    }

    void tryPlay()

    window.addEventListener('pointerdown', unlockPlayback)
    window.addEventListener('touchstart', unlockPlayback)
    window.addEventListener('keydown', unlockPlayback)

    return () => {
      window.removeEventListener('pointerdown', unlockPlayback)
      window.removeEventListener('touchstart', unlockPlayback)
      window.removeEventListener('keydown', unlockPlayback)
      audio.pause()
      audio.src = ''
      audioRef.current = null
    }
  }, [])

  useEffect(() => {
    musicEnabledRef.current = isMusicEnabled

    const audio = audioRef.current
    if (!audio) {
      return
    }

    if (!isMusicEnabled) {
      audio.pause()
      setIsPlaying(false)
      return
    }

    audio.play()
      .then(() => {
        setIsPlaying(true)
      })
      .catch(() => {
        setIsPlaying(false)
      })
  }, [isMusicEnabled])

  useEffect(() => {
    if (pathname !== '/') {
      setShowSplash(false)
      setIsSplashFadingOut(false)
      return
    }

    const hasSeenSplash = sessionStorage.getItem('lgc-splash-seen')

    if (hasSeenSplash) {
      setShowSplash(false)
      setIsSplashFadingOut(false)
      return
    }

    sessionStorage.setItem('lgc-splash-seen', 'true')
    setShowSplash(true)
    setIsSplashFadingOut(false)

    const fadeTimer = window.setTimeout(() => {
      setIsSplashFadingOut(true)
    }, 2800)

    const hideTimer = window.setTimeout(() => {
      setShowSplash(false)
    }, 4000)

    return () => {
      window.clearTimeout(fadeTimer)
      window.clearTimeout(hideTimer)
    }
  }, [pathname])

  const toggleMusic = () => {
    setIsMusicEnabled((current) => !current)
  }

  const handleIntentChoice = (choice) => {
    sessionStorage.setItem('portfolio-intent-choice', choice)
    setIntentChoice(choice)
  }

  const ambientTokens = useMemo(() => createAmbientTokens(pathname), [pathname])

  return (
    <div className="theme-brutalist relative isolate flex min-h-screen flex-col bg-[#fafaf8] text-[#111111]">
      <div className="ambient-identity" aria-hidden="true">
        {ambientTokens.map((token, index) => (
          <span
            key={`${token.side}-${index}`}
            className={`ambient-identity__label ambient-identity__label--${token.side}${token.text === '</>' ? ' ambient-identity__label--code' : ''}`}
            style={{ top: `${token.top}%`, '--ambient-rotation': `${token.rotation}deg` }}
          >
            {token.text}
          </span>
        ))}
      </div>
      <SplashScreen
        isVisible={showSplash}
        isFadingOut={isSplashFadingOut}
      />

      <IntentGateway
        isVisible={pathname === '/' && !showSplash && !intentChoice}
        onChoose={handleIntentChoice}
      />

      <div className="relative z-10 flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/academic-performance-summary" element={<AcademicPerformanceSummaryPage />} />
          <Route path="/bugsense-ai-overview" element={<BugsenseAiOverviewPage />} />
          <Route path="/ai-learning-proof" element={<AiLearningProofPage />} />
          <Route path="/events-conducted" element={<EventsConductedPage />} />
          <Route path="/github-workflow-proof" element={<GitHubWorkflowProofPage />} />
          <Route path="/lgc-articulate-devlang-overview" element={<LgcArticulateDevlangOverviewPage />} />
          <Route path="/lgc-codebase-insight-overview" element={<LgcCodebaseInsightOverviewPage />} />
          <Route path="/lgc-systems-overview" element={<LgcSystemsOverviewPage />} />
          <Route path="/lgc-concept-ai-overview" element={<LgcConceptAiOverviewPage />} />
          <Route path="/lgc-learnlogic-code-overview" element={<LgcLearnlogicCodeOverviewPage />} />
          <Route path="/lgc-resultgrid-overview" element={<LgcResultGridOverviewPage />} />
          <Route path="/lgc-concept-ai-proof" element={<LgcConceptAiProofPage />} />
          <Route path="/ui-answer-evolution" element={<UiAnswerEvolutionPage />} />
          <Route path="/youtube-learning" element={<YouTubeLearningPage />} />
          <Route path="/meetups" element={<MeetupsPage />} />
          <Route path="/quick-overview" element={<RecruiterQuickOverviewPage />} />
          <Route path="/resume" element={<ResumePage />} />
          <Route path="/lgc-acados-overview" element={<LgcAcadOSOverviewPage />} />
          <Route path="/lgc-ecs-overview" element={<LgcEcsOverviewPage />} />
          <Route path="/engineering-thoughts" element={<EngineeringThoughtsPage />} />
          <Route path="/engineering-thoughts/:id" element={<EngineeringThoughtDetailPage />} />
          <Route path="/blogs" element={<BlogsPage />} />
          <Route path="/blogs/:id" element={<BlogPage />} />
          <Route path="/learning-platforms" element={<LearningPlatformsPage />} />
          <Route path="/learning-platforms/:platformSlug" element={<LearningPlatformPage />} />
          <Route path="/learning-platforms/:platformSlug/:domainSlug" element={<LearningDomainPage />} />
          <Route path="/learning-journeys/:platformSlug/:domainSlug/:journeySlug" element={<LearningJourneyPage />} />
          <Route path="/learning-certificates/:platformSlug/:domainSlug/:journeySlug" element={<LearningCertificatesPage />} />
          <Route path="/certifications/:id" element={<CertificationPage />} />
          <Route path="/certifications/:id/media" element={<CertificationMediaPage />} />
          <Route path="/certifications/:id/media/:mediaId" element={<CertificationMediaPage />} />
          <Route path="/professional-certificates" element={<ProfessionalCertificatesPage />} />
          <Route path="/professional-certificates/:id" element={<ProfessionalCertificatePage />} />
          <Route path="/professional-certificates/:id/journey" element={<ProfessionalCertificateJourneyPage />} />
          <Route path="/professional-certificates/:id/courses/:courseId" element={<CourseLearningRecordPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <button
        type="button"
        onClick={toggleMusic}
        className="fixed right-4 z-[60] inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-none border border-[#111111] bg-[#fafaf8] px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#111111] shadow-[6px_6px_0_rgba(17,17,17,0.12)] transition hover:translate-x-[1px] hover:translate-y-[1px] hover:bg-white bottom-[calc(env(safe-area-inset-bottom)+12px)]"
        aria-label={isMusicEnabled ? 'Turn off background music' : 'Turn on background music'}
        aria-pressed={isMusicEnabled}
        title={isMusicEnabled ? 'Music on' : 'Music off'}
      >
        {isMusicEnabled ? (
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polygon points="11 5 6 9 3 9 3 15 6 15 11 19 11 5" />
            <path d="M15.5 8.5a5 5 0 0 1 0 7" />
            <path d="M18.5 5.5a9 9 0 0 1 0 13" />
          </svg>
        ) : (
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polygon points="11 5 6 9 3 9 3 15 6 15 11 19 11 5" />
            <line x1="23" y1="9" x2="17" y2="15" />
            <line x1="17" y1="9" x2="23" y2="15" />
          </svg>
        )}

        <span className="hidden sm:inline">{isMusicEnabled ? 'On' : 'Off'}</span>
      </button>

      <footer className="border-t border-[#c8ff00] bg-[#171a17] px-4 py-5 text-center text-sm leading-relaxed text-[#f7f5eb] sm:text-base">
        <p className="mx-auto max-w-4xl text-base font-bold sm:text-lg">
          Copyright 2026 Ramalingam Jayavelu, Founder and Builder, LGC Systems. All rights reserved.
        </p>
        <p className="mx-auto mt-1 max-w-4xl">
          Declaration: Whatever is present in this webpage is true and confirmed by myself.
        </p>
      </footer>
    </div>
  )
}

export default App
