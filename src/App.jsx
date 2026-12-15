import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { TRAILS } from './data/trails'
import { WelcomeScreen } from './screens/WelcomeScreen'
import { ExploreScreen } from './screens/ExploreScreen'
import { TrailScreen } from './screens/TrailScreen'
import { ProfileScreen } from './screens/ProfileScreen'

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
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-surface-canvas px-4 py-6">
      {/* Subtle FigCraft screen switcher on desktop stage */}
      <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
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

      {/* Exact 390x844 mobile artboard frame from appleonui.figcraft */}
      <div className="relative h-[844px] w-[390px] max-w-full overflow-hidden rounded-[28px] border border-border-default bg-surface-page shadow-card">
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
              <ProfileScreen onSelectTab={handleSelectTab} />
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
    </div>
  )
}
