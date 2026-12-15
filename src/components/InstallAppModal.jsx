import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { DownloadIcon, RidgePicture } from './Icons'

export function usePwaInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState(null)
  const [isInstalled, setIsInstalled] = useState(false)
  const [showGuide, setShowGuide] = useState(false)

  const isStandalone =
    typeof window !== 'undefined' &&
    (window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true)

  const isIOS =
    typeof navigator !== 'undefined' &&
    (/iphone|ipad|ipod/i.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1))

  useEffect(() => {
    if (isStandalone) {
      setIsInstalled(true)
      return
    }

    const onBeforeInstallPrompt = (e) => {
      e.preventDefault()
      setDeferredPrompt(e)
    }

    const onAppInstalled = () => {
      setDeferredPrompt(null)
      setIsInstalled(true)
      setShowGuide(false)
    }

    window.addEventListener('beforeinstallprompt', onBeforeInstallPrompt)
    window.addEventListener('appinstalled', onAppInstalled)

    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstallPrompt)
      window.removeEventListener('appinstalled', onAppInstalled)
    }
  }, [isStandalone])

  const promptInstall = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt()
      const { outcome } = await deferredPrompt.userChoice
      if (outcome === 'accepted') {
        setDeferredPrompt(null)
      }
      return
    }
    setShowGuide(true)
  }

  return {
    canPromptNatively: Boolean(deferredPrompt),
    isInstalled: isInstalled || isStandalone,
    isIOS,
    showGuide,
    setShowGuide,
    promptInstall,
  }
}

export function InstallAppModal({ isOpen, isIOS, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end justify-center bg-ink-primary/40 p-4 backdrop-blur-[2px] sm:items-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[360px] rounded-[24px] bg-surface-card p-6 shadow-card"
          >
            <div className="mb-4 flex items-center gap-3">
              <div className="h-[52px] w-[52px] shrink-0 overflow-hidden rounded-[14px] shadow-sm">
                <RidgePicture variant="card" className="h-full w-full" />
              </div>
              <div className="flex flex-col">
                <h3 className="text-[17px] font-semibold leading-[24px] text-ink-primary">
                  Cài đặt Ridgeline Trails
                </h3>
                <span className="text-[13px] font-normal leading-[18px] text-ink-secondary">
                  Mở toàn màn hình &amp; dùng khi ngoại tuyến
                </span>
              </div>
            </div>

            {isIOS ? (
              <ol className="mb-5 flex flex-col gap-3 rounded-[16px] bg-surface-page p-4 text-[14px] leading-[20px] text-ink-primary">
                <li className="flex items-start gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-primary text-[12px] font-medium text-ink-onBrand">
                    1
                  </span>
                  <span>
                    Trên trình duyệt <strong>Safari</strong>, bấm biểu tượng{' '}
                    <strong>Chia sẻ (Share)</strong> ở thanh dưới cùng.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-primary text-[12px] font-medium text-ink-onBrand">
                    2
                  </span>
                  <span>
                    Cuộn xuống và chọn{' '}
                    <strong>Thêm vào MH chính (Add to Home Screen)</strong>, sau đó bấm{' '}
                    <strong>Thêm (Add)</strong>.
                  </span>
                </li>
              </ol>
            ) : (
              <ol className="mb-5 flex flex-col gap-3 rounded-[16px] bg-surface-page p-4 text-[14px] leading-[20px] text-ink-primary">
                <li className="flex items-start gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-primary text-[12px] font-medium text-ink-onBrand">
                    1
                  </span>
                  <span>
                    Trên <strong>Android Chrome</strong>, mở menu <strong>⋮</strong> (góc trên bên
                    phải) và chọn <strong>Cài đặt ứng dụng / Thêm vào màn hình chính</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-primary text-[12px] font-medium text-ink-onBrand">
                    2
                  </span>
                  <span>
                    Trên <strong>iPhone / iPad (Safari)</strong>, nhấn nút <strong>Chia sẻ</strong>{' '}
                    và chọn <strong>Thêm vào MH chính</strong>.
                  </span>
                </li>
              </ol>
            )}

            <button
              type="button"
              onClick={onClose}
              className="flex h-[46px] w-full items-center justify-center rounded-[14px] bg-brand-primary text-[14px] font-medium text-ink-onBrand transition-colors hover:bg-[#195C4C]"
            >
              Đã hiểu
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function InstallButton({ onClick, compact = false }) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.96 }}
      onClick={onClick}
      className={
        compact
          ? 'inline-flex items-center gap-1.5 rounded-full bg-[#1F5E4B] px-3.5 py-1.5 text-[12px] font-medium leading-[16px] text-ink-onBrand shadow-sm transition-colors hover:bg-[#184B3C]'
          : 'flex h-[44px] w-full items-center justify-center gap-2 rounded-[14px] bg-[#1F5E4B] px-4 text-[14px] font-medium leading-[20px] text-ink-onBrand shadow-sm transition-colors hover:bg-[#184B3C]'
      }
    >
      <DownloadIcon className={compact ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
      <span>Cài đặt ứng dụng</span>
    </motion.button>
  )
}
