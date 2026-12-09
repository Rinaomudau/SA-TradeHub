import { useState } from 'react'
import LocationFields from './LocationFields'

// Bottom sheet for choosing the person's location (inside the phone-frame)
export default function LocationSheet({ initial, onSave, onClose }) {
  const [loc, setLoc] = useState({ province: initial?.province || '', town: initial?.town || '' })
  const canSave = !!loc.province && !!loc.town.trim()
  return (
    <div role="dialog" aria-modal="true" aria-label="Set your location" onClick={onClose}
      style={{ position: 'absolute', inset: 0, zIndex: 1000, background: 'rgba(14,21,48,.6)', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
      <div onClick={e => e.stopPropagation()} style={{ width: 390, maxWidth: '100%', background: 'var(--cream)', borderRadius: '24px 24px 0 0', padding: '8px 22px 26px', boxShadow: 'var(--shadow-lg)' }}>
        <div className="tradehub-accent" style={{ margin: '0 -22px 16px' }} />
        <div style={{ fontFamily: 'Syne', fontSize: 18, fontWeight: 800, color: 'var(--text)', marginBottom: 4 }}>Set your location</div>
        <div style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 16 }}>We'll show listings, runners and meet-up suggestions near you.</div>
        <LocationFields province={loc.province} town={loc.town} onChange={setLoc} />
        <button className="btn btn-primary" disabled={!canSave} onClick={() => onSave(loc)} style={{ opacity: canSave ? 1 : .5 }}>Save location</button>
        <button className="btn btn-outline" style={{ width: '100%', marginTop: 10 }} onClick={onClose}>Cancel</button>
      </div>
    </div>
  )
}
