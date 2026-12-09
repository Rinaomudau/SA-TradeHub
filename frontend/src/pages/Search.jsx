import { useState, useEffect, useRef } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { listingsAPI } from '../api'
import { Spinner, EmptyState } from '../components/UI'
import { useSavedListings } from '../context/SavedListingsContext'
import { useLang } from '../context/LanguageContext'
import LocationFields from '../components/LocationFields'
import { placeLabel } from '../data/locations'

const CATS = ['Food', 'Electronics', 'Fashion', 'Services', 'Furniture', 'Education', 'Beauty', 'Other']
const CONDITIONS = ['New', 'Good', 'Fair', 'For parts']

function ResultCard({ l }) {
  const nav = useNavigate()
  const { isSaved, toggleSaved } = useSavedListings()
  const saved = isSaved(l.id)
  return (
    <div className="card card-hover" onClick={() => nav(`/listing/${l.id}`)} style={{ display: 'flex', gap: 12, padding: 10, marginBottom: 10, alignItems: 'center' }}>
      <div style={{ width: 72, height: 72, borderRadius: 12, background: 'var(--clay-lt)', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, overflow: 'hidden' }}>
        {l.image_url ? <img src={l.image_url} alt={l.title} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : (l.emoji || '📦')}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: 'Syne', fontSize: 13, fontWeight: 700, color: 'var(--text)', lineHeight: 1.3, marginBottom: 2 }}>{l.title}</div>
        <div style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 6 }}>{l.category} · {l.condition} · 📍 {placeLabel(l.section, l.province)}</div>
        <div style={{ fontFamily: 'Syne', fontSize: 15, fontWeight: 800, color: 'var(--clay)' }}>R{l.price}</div>
      </div>
      <button aria-label={saved ? 'Remove from saved listings' : 'Save listing'} onClick={e => { e.stopPropagation(); toggleSaved(l.id) }}
        style={{ border: 0, background: 'none', color: saved ? 'var(--red)' : 'var(--muted2)', fontSize: 18, cursor: 'pointer', padding: 6 }}>
        <i className={saved ? 'fas fa-heart' : 'far fa-heart'} />
      </button>
    </div>
  )
}

const chip = active => ({
  border: active ? '1px solid var(--clay)' : '1px solid var(--border)', background: active ? 'var(--clay)' : '#fff', color: active ? '#fff' : 'var(--text2)',
  borderRadius: 20, padding: '6px 12px', fontSize: 12, fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap', fontFamily: 'DM Sans',
})

export default function Search() {
  const nav = useNavigate()
  const { t } = useLang()
  const [params, setParams] = useSearchParams()
  const [q, setQ] = useState(params.get('q') || '')
  const [showFilters, setShowFilters] = useState(false)
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(true)
  const reqId = useRef(0)

  const f = {
    category: params.get('category') || '',
    section: params.get('section') || '',
    province: params.get('province') || '',
    condition: params.get('condition') || '',
    min: params.get('min') || '',
    max: params.get('max') || '',
    sort: params.get('sort') || 'newest',
    photo: params.get('photo') === '1',
    q: params.get('q') || '',
  }

  function update(changes) {
    const next = { ...f, ...changes }
    const p = new URLSearchParams()
    if (next.q) p.set('q', next.q)
    if (next.category) p.set('category', next.category)
    if (next.province) p.set('province', next.province)
    if (next.section) p.set('section', next.section)
    if (next.condition) p.set('condition', next.condition)
    if (next.min) p.set('min', next.min)
    if (next.max) p.set('max', next.max)
    if (next.sort && next.sort !== 'newest') p.set('sort', next.sort)
    if (next.photo) p.set('photo', '1')
    setParams(p, { replace: true })
  }

  const activeCount = [f.category, f.province, f.section, f.condition, f.min, f.max, f.photo, f.sort !== 'newest'].filter(Boolean).length

  useEffect(() => {
    const id = ++reqId.current
    setLoading(true)
    listingsAPI.getAll({
      search: f.q || undefined, category: f.category || undefined, section: f.section || undefined, province: f.province || undefined,
      condition: f.condition || undefined, min_price: f.min || undefined, max_price: f.max || undefined,
      sort: f.sort, has_photo: f.photo ? '1' : undefined, limit: 100,
    }).then(r => { if (id === reqId.current) setResults(r.data.listings || []) })
      .catch(() => { if (id === reqId.current) setResults([]) })
      .finally(() => { if (id === reqId.current) setLoading(false) })
  }, [params])

  const label = { fontFamily: 'Syne', fontSize: 11, fontWeight: 700, color: 'var(--muted2)', letterSpacing: '.06em', textTransform: 'uppercase', margin: '14px 0 8px' }

  return (
    <div>
      <div className="topbar">
        <button className="icon-btn" onClick={() => nav(-1)} aria-label={t('common.back')}><i className="fas fa-arrow-left" /></button>
        <div className="brand" style={{ fontSize: 16 }}>{t('search.title')}</div>
        <div style={{ width: 36 }} />
      </div>

      <form onSubmit={e => { e.preventDefault(); update({ q: q.trim() }) }}
        style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '12px 20px', background: '#fff', borderRadius: 10, border: '1px solid var(--border)', padding: '0 8px 0 14px', height: 46 }}>
        <i className="fas fa-search" style={{ color: 'var(--muted)', fontSize: 15 }} />
        <input autoFocus value={q} onChange={e => setQ(e.target.value)} placeholder={t('search.placeholder')}
          style={{ flex: 1, border: 'none', outline: 'none', fontFamily: 'DM Sans', fontSize: 14, color: 'var(--text)', background: 'transparent' }} />
        <button type="button" onClick={() => setShowFilters(s => !s)} aria-expanded={showFilters}
          style={{ background: activeCount ? 'var(--clay)' : 'var(--sand)', color: activeCount ? '#fff' : 'var(--text2)', border: 'none', borderRadius: 8, height: 32, padding: '0 10px', fontSize: 12, fontWeight: 700, fontFamily: 'Syne', cursor: 'pointer' }}>
          <i className="fas fa-sliders-h" /> {t('common.filters')}{activeCount ? ` (${activeCount})` : ''}
        </button>
      </form>

      {showFilters && (
        <div style={{ margin: '0 20px 8px', background: '#fff', border: '1px solid var(--border2)', borderRadius: 'var(--radius)', padding: '2px 14px 14px' }}>
          <div style={label}>{t('search.category')}</div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <button style={chip(!f.category)} onClick={() => update({ category: '' })}>{t('common.all')}</button>
            {CATS.map(c => <button key={c} style={chip(f.category === c)} onClick={() => update({ category: f.category === c ? '' : c })}>{c}</button>)}
          </div>

          <div style={label}>Location</div>
          <LocationFields allowAll compact province={f.province} town={f.section} onChange={l => update({ province: l.province, section: l.town })} />

          <div style={label}>{t('search.price')}</div>
          <div style={{ display: 'flex', gap: 10 }}>
            <input className="form-input" type="number" min="0" inputMode="numeric" placeholder={t('search.min')} defaultValue={f.min} key={'min' + f.min}
              onBlur={e => e.target.value !== f.min && update({ min: e.target.value })} />
            <input className="form-input" type="number" min="0" inputMode="numeric" placeholder={t('search.max')} defaultValue={f.max} key={'max' + f.max}
              onBlur={e => e.target.value !== f.max && update({ max: e.target.value })} />
          </div>

          <div style={label}>{t('search.condition')}</div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {CONDITIONS.map(c => <button key={c} style={chip(f.condition === c)} onClick={() => update({ condition: f.condition === c ? '' : c })}>{c}</button>)}
          </div>

          <div style={label}>{t('search.sort')}</div>
          <select className="form-input" value={f.sort} onChange={e => update({ sort: e.target.value })}>
            <option value="newest">{t('search.newest')}</option>
            <option value="price_asc">{t('search.priceAsc')}</option>
            <option value="price_desc">{t('search.priceDesc')}</option>
          </select>

          <label style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 14, fontSize: 13, color: 'var(--text2)', cursor: 'pointer' }}>
            <input type="checkbox" checked={f.photo} onChange={e => update({ photo: e.target.checked })} style={{ width: 16, height: 16, accentColor: 'var(--clay)' }} />
            {t('search.photoOnly')}
          </label>

          {activeCount > 0 && (
            <button className="btn btn-outline" style={{ marginTop: 14, width: '100%' }} onClick={() => update({ category: '', province: '', section: '', condition: '', min: '', max: '', sort: 'newest', photo: false })}>
              {t('common.clear')}
            </button>
          )}
        </div>
      )}

      <div style={{ padding: '4px 20px 20px' }}>
        {!loading && <div style={{ fontSize: 12, color: 'var(--muted)', margin: '4px 0 10px', fontWeight: 600 }}>
          {results.length === 1 ? t('search.result1') : t('search.results', { n: results.length })}
        </div>}
        {loading ? <Spinner /> : results.length === 0
          ? <EmptyState emoji="🔍" message={t('search.none')} />
          : results.map(l => <ResultCard key={l.id} l={l} />)}
      </div>
    </div>
  )
}
