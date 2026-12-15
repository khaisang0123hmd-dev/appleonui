import React, { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronRightIcon, RidgePicture, SearchIcon } from '../components/Icons'
import { TabBar } from '../components/TabBar'
import { FILTERS, TRAILS, USER_PROFILE } from '../data/trails'

export function ExploreScreen({ onSelectTrail, onSelectTab }) {
  const [query, setQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('Nearby')
  const [showAll, setShowAll] = useState(false)

  const filteredTrails = useMemo(() => {
    return TRAILS.filter((trail) => {
      const matchesFilter = showAll || activeFilter === 'Nearby' || trail.category.includes(activeFilter)
      const q = query.trim().toLowerCase()
      const matchesQuery =
        !q ||
        trail.name.toLowerCase().includes(q) ||
        trail.location.toLowerCase().includes(q) ||
        trail.difficulty.toLowerCase().includes(q)
      return matchesFilter && matchesQuery
    })
  }, [activeFilter, query, showAll])

  return (
    <div className="flex h-full w-full flex-col bg-surface-page">
      <div className="no-scrollbar flex flex-1 flex-col gap-[20px] overflow-y-auto px-[24px] pt-[56px] pb-[24px]">
        {/* Header */}
        <div className="flex items-center justify-between gap-[12px]">
          <div className="flex flex-col gap-[2px]">
            <span className="text-[13px] font-normal leading-[18px] text-ink-secondary">
              Good morning
            </span>
            <h1 className="text-[22px] font-semibold leading-[30px] text-ink-primary">
              {USER_PROFILE.name}
            </h1>
          </div>
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={() => onSelectTab('profile')}
            aria-label="Open profile"
            className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[22px] bg-brand-soft text-[14px] font-medium leading-[20px] text-brand-primary transition-transform"
          >
            {USER_PROFILE.initials}
          </motion.button>
        </div>

        {/* Search */}
        <label className="flex h-[52px] w-full shrink-0 cursor-text items-center gap-[10px] rounded-[16px] border border-border-default bg-surface-card px-[16px] py-[14px] focus-within:border-brand-primary">
          <SearchIcon className="h-[20px] w-[20px] shrink-0 text-ink-secondary" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search trails and places"
            className="w-full bg-transparent text-[15px] font-normal leading-[22px] text-ink-primary outline-none placeholder:text-ink-secondary"
          />
        </label>

        {/* Filters */}
        <div className="no-scrollbar flex shrink-0 items-center gap-[8px] overflow-x-auto">
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter && !showAll
            return (
              <button
                key={filter}
                type="button"
                onClick={() => {
                  setShowAll(false)
                  setActiveFilter(filter)
                }}
                className="relative flex h-[36px] shrink-0 items-center justify-center rounded-full px-[16px] py-[8px] text-[14px] font-medium leading-[20px]"
              >
                {isActive ? (
                  <motion.span
                    layoutId="activeFilterPill"
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    className="absolute inset-0 rounded-full bg-brand-primary"
                  />
                ) : (
                  <span className="absolute inset-0 rounded-full bg-surface-sunken" />
                )}
                <span
                  className={`relative z-10 transition-colors duration-200 ${
                    isActive ? 'text-ink-onBrand' : 'text-ink-primary'
                  }`}
                >
                  {filter}
                </span>
              </button>
            )
          })}
        </div>

        {/* Section title */}
        <div className="flex items-center justify-between gap-[8px]">
          <h2 className="text-[17px] font-semibold leading-[24px] text-ink-primary">
            Popular this week
          </h2>
          <button
            type="button"
            onClick={() => {
              setQuery('')
              setActiveFilter('Nearby')
              setShowAll((prev) => !prev)
            }}
            className="text-[14px] font-medium leading-[20px] text-brand-primary transition-opacity hover:opacity-80"
          >
            {showAll ? 'Reset' : 'See all'}
          </button>
        </div>

        {/* Trails */}
        <div className="flex flex-col gap-[12px]">
          {filteredTrails.length > 0 ? (
            filteredTrails.map((trail, index) => (
              <motion.button
                key={trail.id}
                type="button"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: index * 0.04, ease: 'easeOut' }}
                whileTap={{ scale: 0.985 }}
                onClick={() => onSelectTrail(trail)}
                className="flex h-[96px] w-full items-center gap-[14px] rounded-[20px] bg-surface-card p-[12px] text-left shadow-card transition-shadow hover:shadow-md"
              >
                <div className="h-[72px] w-[72px] shrink-0 overflow-hidden rounded-[14px]">
                  <RidgePicture variant="card" className="h-full w-full" />
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
                  <span className="truncate text-[17px] font-semibold leading-[24px] text-ink-primary">
                    {trail.name}
                  </span>
                  <span className="truncate text-[13px] font-normal leading-[18px] text-ink-secondary">
                    {trail.details}
                  </span>
                </div>
                <ChevronRightIcon size={20} className="h-[20px] w-[20px] shrink-0 text-ink-secondary" />
              </motion.button>
            ))
          ) : (
            <div className="rounded-[20px] bg-surface-card p-[20px] text-center shadow-card">
              <p className="text-[15px] text-ink-secondary">No matching trails found.</p>
            </div>
          )}
        </div>
      </div>

      <TabBar current="explore" onSelectTab={onSelectTab} />
    </div>
  )
}
