import React from 'react'
import { motion } from 'framer-motion'
import { BookmarkIcon, ChartIcon, MountainIcon, UserIcon } from './Icons'

const TABS = [
  { id: 'explore', label: 'Explore', Icon: MountainIcon },
  { id: 'saved', label: 'Saved', Icon: BookmarkIcon },
  { id: 'activity', label: 'Activity', Icon: ChartIcon },
  { id: 'profile', label: 'Profile', Icon: UserIcon },
]

export function TabBar({ current = 'explore', onSelectTab }) {
  return (
    <nav
      aria-label="Primary navigation"
      className="flex h-[81px] w-full shrink-0 items-start border-t border-border-default bg-surface-card px-[12px] pt-[10px] pb-[26px]"
    >
      {TABS.map(({ id, label, Icon }) => {
        const isActive = current === id
        return (
          <motion.button
            key={id}
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={() => onSelectTab?.(id)}
            className={`flex flex-1 flex-col items-center gap-[4px] transition-colors duration-200 ${
              isActive ? 'text-brand-primary' : 'text-ink-secondary hover:text-ink-primary'
            }`}
          >
            <Icon className="h-[24px] w-[24px]" />
            <span className="text-[12px] font-medium leading-[16px] tracking-normal">
              {label}
            </span>
          </motion.button>
        )
      })}
    </nav>
  )
}
