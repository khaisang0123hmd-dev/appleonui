import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  BellIcon,
  BookmarkIcon,
  ChevronRightIcon,
  DownloadIcon,
  SlidersIcon,
} from '../components/Icons'
import { TabBar } from '../components/TabBar'
import { USER_PROFILE } from '../data/trails'

const MENU_ITEMS = [
  { id: 'saved', label: 'Saved trails', Icon: BookmarkIcon, iconProps: { size: 20 }, note: '3 trails saved for offline access' },
  { id: 'offline', label: 'Offline maps', Icon: DownloadIcon, iconProps: {}, note: 'Northfork Valley · 42 MB downloaded' },
  { id: 'notifications', label: 'Notifications', Icon: BellIcon, iconProps: {}, note: 'Trail weather & closure alerts on' },
  { id: 'settings', label: 'Settings', Icon: SlidersIcon, iconProps: {}, note: 'Metric units (km, m)' },
]

export function ProfileScreen({ onSelectTab, isInstalled = false, onInstallClick }) {
  const [activeMenu, setActiveMenu] = useState(null)

  return (
    <div className="flex h-full w-full flex-col bg-surface-page">
      <div className="no-scrollbar flex flex-1 flex-col gap-[24px] overflow-y-auto px-[24px] pt-[72px] pb-[24px]">
        {/* Who */}
        <div className="flex flex-col items-center gap-[6px]">
          <div className="flex h-[88px] w-[88px] items-center justify-center rounded-[44px] bg-brand-soft text-[22px] font-semibold leading-[30px] text-brand-primary">
            {USER_PROFILE.initials}
          </div>
          <h1 className="text-[22px] font-semibold leading-[30px] text-ink-primary">
            {USER_PROFILE.name}
          </h1>
          <p className="text-[15px] font-normal leading-[22px] text-ink-secondary">
            {USER_PROFILE.subtitle}
          </p>
        </div>

        {/* Figures */}
        <div className="grid grid-cols-3 gap-[10px]">
          {USER_PROFILE.stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col gap-[2px] rounded-[16px] bg-surface-card p-[16px]"
            >
              <span className="text-[17px] font-semibold leading-[24px] text-ink-primary">
                {stat.value}
              </span>
              <span className="text-[13px] font-normal leading-[18px] text-ink-secondary">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Menu */}
        <div className="flex flex-col rounded-[20px] bg-surface-card px-[16px] py-[4px]">
          {MENU_ITEMS.map(({ id, label, Icon, iconProps }) => (
            <motion.button
              key={id}
              type="button"
              whileTap={{ scale: 0.99 }}
              onClick={() => setActiveMenu((prev) => (prev === id ? null : id))}
              className="flex h-[50px] w-full items-center gap-[12px] py-[14px] text-left transition-opacity hover:opacity-80"
            >
              <Icon {...iconProps} className="h-[20px] w-[20px] shrink-0 text-brand-primary" />
              <span className="flex-1 text-[15px] font-normal leading-[22px] text-ink-primary">
                {label}
              </span>
              <ChevronRightIcon size={16} className="h-[16px] w-[16px] shrink-0 text-ink-secondary" />
            </motion.button>
          ))}

          {!isInstalled && onInstallClick && (
            <motion.button
              type="button"
              whileTap={{ scale: 0.99 }}
              onClick={onInstallClick}
              className="flex h-[50px] w-full items-center gap-[12px] border-t border-border-default/60 py-[14px] text-left transition-opacity hover:opacity-80"
            >
              <DownloadIcon className="h-[20px] w-[20px] shrink-0 text-brand-primary" />
              <span className="flex-1 text-[15px] font-medium leading-[22px] text-brand-primary">
                Cài đặt ứng dụng
              </span>
              <ChevronRightIcon size={16} className="h-[16px] w-[16px] shrink-0 text-brand-primary" />
            </motion.button>
          )}
        </div>

        <AnimatePresence>
          {activeMenu && (
            <motion.div
              key={activeMenu}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="rounded-[16px] bg-brand-soft px-[16px] py-[12px] text-[13px] font-medium leading-[18px] text-brand-primary"
            >
              {MENU_ITEMS.find((item) => item.id === activeMenu)?.note}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <TabBar current="profile" onSelectTab={onSelectTab} />
    </div>
  )
}
