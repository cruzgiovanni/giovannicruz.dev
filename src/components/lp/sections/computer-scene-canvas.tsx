'use client'

import { useEffect, useRef, useCallback, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useLocale } from '@/components/locale-provider'
import { initScene } from './computer-scene'
import { ComputerStill } from './computer-still'

export function ComputerSceneCanvas({ onReadyAction }: { onReadyAction?: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const router = useRouter()
  const locale = useLocale()
  const [failed, setFailed] = useState(false)

  // Phones: CruzTosh on its own, full screen, until there's a mobile take on the scene
  const handleScreenClick = useCallback(() => {
    router.push('/cruztosh')
  }, [router])

  useEffect(() => {
    if (!containerRef.current) return
    try {
      return initScene(containerRef.current, locale, onReadyAction, handleScreenClick)
    } catch (error) {
      console.error(error)
      setFailed(true)
      onReadyAction?.()
    }
  }, [locale, onReadyAction, handleScreenClick])

  if (failed) return <ComputerStill locale={locale} />

  return <div ref={containerRef} className="absolute inset-0" />
}
