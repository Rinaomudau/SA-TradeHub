import { createContext, useContext, useState, useCallback, useEffect } from 'react'
import { useAuth } from './AuthContext'
import { authAPI } from '../api'
import LocationSheet from '../components/LocationSheet'

const LocationCtx = createContext(null)
const KEY = 'vendalink_location'

function readStored() {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || 'null')
    if (v && typeof v === 'object' && (v.province || v.town)) return { province: v.province || '', town: v.town || '' }
  } catch (_) {}
  return null
}

export function LocationProvider({ children }) {
  const { user, refreshUser } = useAuth()
  const [location, setLocationState] = useState(readStored)
  const [open, setOpen] = useState(false)

  // Signed-in users with a saved profile location get it as their default
  useEffect(() => {
    if (!location && user && (user.province || user.section)) {
      setLocationState({ province: user.province || '', town: user.section || '' })
    }
  }, [user]) // eslint-disable-line react-hooks/exhaustive-deps

  const setLocation = useCallback(async (loc) => {
    const next = loc && (loc.province || loc.town) ? { province: loc.province || '', town: (loc.town || '').trim() } : null
    setLocationState(next)
    try { next ? localStorage.setItem(KEY, JSON.stringify(next)) : localStorage.removeItem(KEY) } catch (_) {}
    if (next && localStorage.getItem('vendalink_token')) {
      try { await authAPI.update({ province: next.province, section: next.town }); await refreshUser() } catch (_) { /* profile sync is best-effort */ }
    }
  }, [refreshUser])

  return (
    <LocationCtx.Provider value={{ location, setLocation, open, openPicker: () => setOpen(true), closePicker: () => setOpen(false) }}>
      {children}
    </LocationCtx.Provider>
  )
}

export const useUserLocation = () => useContext(LocationCtx)

// Rendered inside the app frame so the sheet lines up with the phone screen
export function LocationSheetHost() {
  const { open, location, setLocation, closePicker } = useUserLocation()
  if (!open) return null
  return <LocationSheet initial={location} onClose={closePicker} onSave={loc => { setLocation(loc); closePicker() }} />
}
