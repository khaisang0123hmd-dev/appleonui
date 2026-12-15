import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeftIcon, PinIcon, RidgePicture } from '../components/Icons'

export function TrailScreen({ trail, onBack }) {
  const [hikeStarted, setHikeStarted] = useState(false)

  const figures = [
    { value: trail.distance, label: 'Distance' },
    { value: trail.climb, label: 'Climb' },
    { value: trail.time, label: 'Time' },
  ]

  return (
    <div className="relative flex h-full w-full flex-col bg-surface-page">
      {/* Hero illustration */}
      <div className="h-[300px] w-full shrink-0 overflow-hidden">
        <RidgePicture variant="trail" className="h-full w-full" />
      </div>

      {/* Floating Back Button */}
      <motion.button
        type="button"
        whileTap={{ scale: 0.92 }}
        onClick={onBack}
        aria-label="Back to Explore"
        className="absolute top-[52px] left-[20px] flex h-[44px] w-[44px] items-center justify-center rounded-[22px] bg-surface-card text-ink-primary shadow-sm transition-transform"
      >
        <ArrowLeftIcon className="h-[20px] w-[20px]" />
      </motion.button>

      {/* Content */}
      <div className="no-scrollbar flex flex-1 flex-col justify-between gap-[20px] overflow-y-auto p-[24px]">
        <div className="flex flex-col gap-[16px]">
          <div className="flex flex-col gap-[6px]">
            <h1 className="text-[30px] font-bold leading-[38px] text-ink-primary">
              {trail.name}
            </h1>
            <div className="flex items-center gap-[6px]">
              <PinIcon className="h-[16px] w-[16px] shrink-0 text-ink-secondary" />
              <span className="text-[15px] font-normal leading-[22px] text-ink-secondary">
                {trail.location}
              </span>
            </div>
          </div>

          {/* Figures */}
          <div className="grid grid-cols-3 gap-[10px]">
            {figures.map((fig) => (
              <div
                key={fig.label}
                className="flex flex-col gap-[2px] rounded-[16px] bg-surface-card p-[16px]"
              >
                <span className="text-[17px] font-semibold leading-[24px] text-ink-primary">
                  {fig.value}
                </span>
                <span className="text-[13px] font-normal leading-[18px] text-ink-secondary">
                  {fig.label}
                </span>
              </div>
            ))}
          </div>

          <h2 className="text-[17px] font-semibold leading-[24px] text-ink-primary">
            About this trail
          </h2>

          <p className="text-[15px] font-normal leading-[22px] text-ink-secondary">
            {trail.about}
          </p>

          <AnimatePresence>
            {hikeStarted && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="rounded-[16px] border border-brand-primary/20 bg-brand-soft px-[16px] py-[12px] text-[13px] font-medium leading-[18px] text-brand-primary"
              >
                Offline map cached · GPS tracking active for {trail.name}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.985 }}
          onClick={() => setHikeStarted((prev) => !prev)}
          className={`flex h-[52px] w-full shrink-0 items-center justify-center rounded-[16px] px-[24px] py-[16px] text-[14px] font-medium leading-[20px] transition-colors ${
            hikeStarted
              ? 'bg-ink-primary text-ink-onBrand'
              : 'bg-brand-primary text-ink-onBrand hover:bg-[#195C4C]'
          }`}
        >
          {hikeStarted ? 'Pause hike' : 'Start hike'}
        </motion.button>
      </div>
    </div>
  )
}
