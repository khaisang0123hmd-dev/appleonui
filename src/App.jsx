import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { TRAILS } from './data/trails'
import { WelcomeScreen } from './screens/WelcomeScreen'
import { ExploreScreen } from './screens/ExploreScreen'
import { TrailScreen } from './screens/TrailScreen'
import { ProfileScreen } from './screens/ProfileScreen'
import { InstallAppModal, InstallButton, usePwaInstall } from './components/InstallAppModal'

const SCREEN_LIST = [
  { id: 'welcome', label: 'Welcome' },
  { id: 'explore', label: 'Explore' },
  { id: 'trail', label: 'Trail' },
  { id: 'profile', label: 'Profile' },
]

// Exact dissolve transition extracted from appleonui.figcraft:
// duration_ms: 200, easing: "easeOut", transition: { type: "dissolve" }
const DISSOLVE_TRANSITION = {
  duration: 0.2,
  ease: [0, 0, 0.58, 1],
}

export default function App() {
  const [screen, setScreen] = useState('welcome')
  const [selectedTrail, setSelectedTrail] = useState(TRAILS[0])
  const [toast, setToast] = useState(null)

  const { isInstalled, isIOS, showGuide, setShowGuide, promptInstall } = usePwaInstall()

  const handleSelectTab = (tabId) => {
    if (tabId === 'explore') {
      setScreen('explore')
    } else if (tabId === 'profile') {
      setScreen('profile')
    } else if (tabId === 'saved') {
      setToast('3 trails saved offline')
      setTimeout(() => setToast(null), 1800)
    } else if (tabId === 'activity') {
      setToast('128 km · 23 hikes this year')
      setTimeout(() => setToast(null), 1800)
    }
  }

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-surface-page sm:bg-surface-canvas sm:px-4 sm:py-6">
      {/* Top bar: screen switcher on desktop + Install App button when not in standalone mode */}
      {!isInstalled && (
        <div className="flex w-full max-w-[390px] flex-wrap items-center justify-between gap-2 px-4 py-2.5 sm:mb-4 sm:justify-center sm:px-0 sm:py-0">
          <div className="hidden flex-wrap items-center justify-center gap-2 sm:flex">
            {SCREEN_LIST.map((item) => {
              const active = screen === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setScreen(item.id)}
                  className={`rounded-full px-3.5 py-1.5 text-[12px] font-medium leading-[16px] transition-colors duration-200 ${
                    active
                      ? 'bg-brand-primary text-ink-onBrand'
                      : 'border border-border-default bg-surface-card text-ink-secondary hover:text-ink-primary'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </div>

          <span className="text-[12px] font-semibold text-brand-primary sm:hidden">
            Ridgeline Trails
          </span>

          <InstallButton compact onClick={promptInstall} />
        </div>
      )}

      {/* Exact 390x844 mobile artboard on desktop, edge-to-edge full-screen on mobile / standalone PWA */}
      <div
        className={`relative w-full overflow-hidden bg-surface-page sm:h-[844px] sm:w-[390px] sm:rounded-[28px] sm:border sm:border-border-default sm:shadow-card ${
          isInstalled ? 'h-dvh' : 'h-[calc(100dvh-48px)]'
        }`}
      >
        <AnimatePresence mode="wait">
          {screen === 'welcome' && (
            <motion.div
              key="welcome"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={DISSOLVE_TRANSITION}
              className="h-full w-full"
            >
              <WelcomeScreen onGetStarted={() => setScreen('explore')} />
            </motion.div>
          )}

          {screen === 'explore' && (
            <motion.div
              key="explore"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={DISSOLVE_TRANSITION}
              className="h-full w-full"
            >
              <ExploreScreen
                onSelectTrail={(trail) => {
                  setSelectedTrail(trail)
                  setScreen('trail')
                }}
                onSelectTab={handleSelectTab}
              />
            </motion.div>
          )}

          {screen === 'trail' && (
            <motion.div
              key="trail"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={DISSOLVE_TRANSITION}
              className="h-full w-full"
            >
              <TrailScreen trail={selectedTrail} onBack={() => setScreen('explore')} />
            </motion.div>
          )}

          {screen === 'profile' && (
            <motion.div
              key="profile"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={DISSOLVE_TRANSITION}
              className="h-full w-full"
            >
              <ProfileScreen
                onSelectTab={handleSelectTab}
                isInstalled={isInstalled}
                onInstallClick={promptInstall}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Subtle feedback toast for non-screen tab bar items (Saved / Activity) */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={DISSOLVE_TRANSITION}
              className="pointer-events-none absolute bottom-[96px] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink-primary px-4 py-2 text-[12px] font-medium text-ink-onBrand shadow-card"
            >
              {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <InstallAppModal
        isOpen={showGuide}
        isIOS={isIOS}
        onClose={() => setShowGuide(false)}
      />
    </div>
  )
}
