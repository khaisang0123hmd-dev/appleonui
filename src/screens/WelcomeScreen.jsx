import React from 'react'
import { motion } from 'framer-motion'
import { RidgePicture } from '../components/Icons'

export function WelcomeScreen({ onGetStarted }) {
  return (
    <div className="flex h-full w-full flex-col bg-surface-page">
      <div className="h-[48dvh] max-h-[440px] min-h-[260px] w-full shrink-0 overflow-hidden sm:h-[440px]">
        <RidgePicture variant="welcome" className="h-full w-full" />
      </div>

      <div className="flex flex-1 flex-col justify-between px-[24px] pt-[32px] pb-[24px]">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="flex flex-col gap-[12px]"
        >
          <span className="text-[12px] font-medium leading-[16px] tracking-normal text-brand-primary">
            RIDGELINE TRAILS
          </span>
          <h1 className="text-[30px] font-bold leading-[38px] tracking-normal text-ink-primary">
            Find your next trail
          </h1>
          <p className="text-[15px] font-normal leading-[22px] tracking-normal text-ink-secondary">
            Maps, distances and notes for quiet walks and long climbs, saved for when there is no signal.
          </p>
        </motion.div>

        <div className="flex flex-col items-center gap-[16px]">
          <motion.button
            type="button"
            whileTap={{ scale: 0.985 }}
            onClick={onGetStarted}
            className="flex h-[52px] w-full items-center justify-center rounded-[16px] bg-brand-primary px-[24px] py-[16px] text-[14px] font-medium leading-[20px] tracking-normal text-ink-onBrand transition-colors hover:bg-[#195C4C]"
          >
            Get started
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={onGetStarted}
            className="text-[14px] font-medium leading-[20px] tracking-normal text-brand-primary transition-opacity hover:opacity-80"
          >
            I already have an account
          </motion.button>
        </div>
      </div>
    </div>
  )
}
