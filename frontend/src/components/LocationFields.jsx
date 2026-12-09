import { useState } from 'react'
import { PROVINCES, townsOf, isKnownTown } from '../data/locations'

const OTHER = '__other__'

// Province + town selectors. Town list depends on province; "Other…" lets people type any town.
// allowAll: adds an "All" option to both selectors (used for filtering).
export default function LocationFields({ province, town, onChange, allowAll = false, compact = false }) {
  const [custom, setCustom] = useState(() => !!town && !!province && !isKnownTown(province, town))
  const towns = townsOf(province)

  function pickProvince(p) {
    setCustom(false)
    onChange({ province: p, town: '' })
  }
  function pickTown(v) {
    if (v === OTHER) { setCustom(true); onChange({ province, town: '' }) }
    else { setCustom(false); onChange({ province, town: v }) }
  }

  const gap = compact ? 0 : 14
  return (
    <>
      <div className="form-group" style={{ marginBottom: gap }}>
        <label className="form-label">Province</label>
        <select className="form-input" value={province || ''} onChange={e => pickProvince(e.target.value)}>
          <option value="">{allowAll ? 'All provinces' : 'Select province'}</option>
          {PROVINCES.map(p => <option key={p} value={p}>{p}</option>)}
        </select>
      </div>
      <div className="form-group" style={{ marginBottom: gap }}>
        <label className="form-label">Town / area</label>
        <select className="form-input" value={custom ? OTHER : (town || '')} onChange={e => pickTown(e.target.value)} disabled={!province}>
          <option value="">{allowAll ? 'All towns' : (province ? 'Select town' : 'Choose a province first')}</option>
          {towns.map(t => <option key={t} value={t}>{t}</option>)}
          <option value={OTHER}>Other (type your town)…</option>
        </select>
        {custom && (
          <input className="form-input" style={{ marginTop: 8 }} maxLength={80} placeholder="Type your town or area" value={town || ''}
            onChange={e => onChange({ province, town: e.target.value })} autoFocus />
        )}
      </div>
    </>
  )
}
