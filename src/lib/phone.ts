import { useSyncExternalStore } from 'react'

const PHONE_QUERY = '(width < 600px), (pointer: coarse) and (height < 600px)'

export function isPhoneScreen() {
  return window.matchMedia(PHONE_QUERY).matches
}

function subscribe(onChange: () => void) {
  const query = window.matchMedia(PHONE_QUERY)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

export function useIsDesktopScreen() {
  return useSyncExternalStore(
    subscribe,
    () => !isPhoneScreen(),
    () => false,
  )
}
