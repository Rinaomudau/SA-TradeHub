import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { listingsAPI, runnersAPI, statsAPI } from '../api'
import { ListingCard, FlashCard, Spinner, EmptyState } from '../components/UI'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { useSavedListings } from '../context/SavedListingsContext'
import { useLang } from '../context/LanguageContext'
import { useUserLocation } from '../context/LocationContext'
import { placeLabel } from '../data/locations'

const CATS = [
  { emoji: '🍖', label: 'Food', cat: 'Food' },
  { emoji: '📱', label: 'Electronics', cat: 'Electronics' },
  { emoji: '🔧', label: 'Services', cat: 'Services' },
  { emoji: '👗', label: 'Fashion', cat: 'Fashion' },
  { emoji: '🏪', label: 'Spaza', cat: 'Spaza' },
  { emoji: '📚', label: 'Education', cat: 'Education' },
  { emoji: '💅', label: 'Beauty', cat: 'Beauty' },
  { emoji: '•••', label: 'More', cat: null },
]

export default function Home() {
  const nav = useNavigate()
  const toast = useToast()
  const { t } = useLang()
  const { user } = useAuth()
  const { savedIds } = useSavedListings()
  const { location, openPicker } = useUserLocation()
  const [scope, setScope] = useState(location?.town ? 'town' : 'all') // town | province | all
  const [listings, setListings] = useState([])
  const [flash, setFlash] = useState([])
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  // If the person sets or changes their location, show their town first
  useEffect(() => { setScope(location?.town ? 'town' : 'all') }, [location?.town, location?.province])

  const scopeParams = scope === 'town' && location?.town
    ? { section: location.town, province: location.province || undefined }
    : scope === 'province' && location?.province ? { province: location.province } : {}
  const placeName = scope === 'town' && location?.town ? location.town : scope === 'province' && location?.province ? location.province : 'South Africa'

  useEffect(() => {
    load()
  }, [scope, location?.town, location?.province])

  async function load() {
    setLoading(true)
    try {
      const [lr, fr, sr] = await Promise.all([
        listingsAPI.getAll({ ...scopeParams, limit: 10 }),
        listingsAPI.getAll({ ...scopeParams, flash: '1', limit: 6 }),
        statsAPI.platform(),
      ])
      setListings(lr.data.listings || [])
      setFlash(fr.data.listings || [])
      setStats(sr.data)
    } catch (e) {
      toast('❌', 'Error', 'Could not load listings')
    } finally {
      setLoading(false)
    }
  }

  function doSearch(e) {
    e.preventDefault()
    nav(search.trim() ? `/search?q=${encodeURIComponent(search.trim())}` : '/search')
  }

  return (
    <>
      {/* Topbar */}
      <div className="topbar">
        <div className="brand">SA <span>TRADEHUB</span></div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="icon-btn" onClick={() => nav('/saved')} aria-label="Saved listings" style={{ position: 'relative' }}>
            <i className="fas fa-heart" style={{ color: 'var(--gold)' }} />
            {savedIds.length > 0 && <span style={{ position: 'absolute', top: -4, right: -4, minWidth: 16, height: 16, padding: '0 4px', borderRadius: 10, background: 'var(--red)', color: '#fff', fontSize: 9, display: 'grid', placeItems: 'center' }}>{savedIds.length}</span>}
          </button>
          {user && (
            <button className="icon-btn" onClick={() => nav('/notifications')} style={{ position: 'relative' }}>
              <i className="fas fa-bell" />
              <div className="notif-dot" />
            </button>
          )}
          <button className="icon-btn" onClick={() => nav(user ? '/profile' : '/login')}>
            <i className={user ? 'fas fa-user-check' : 'fas fa-user'} />
          </button>
        </div>
      </div>

      {/* Location + scope */}
      <div className="section-pills" style={{ alignItems: 'center' }}>
        <button className="pill" onClick={openPicker} style={{ background: 'rgba(25,198,163,.16)', color: 'var(--gold)', fontWeight: 700 }}>
          <i className="fas fa-map-marker-alt" /> {location ? placeLabel(location.town, location.province) : 'Set your location'} <i className="fas fa-chevron-down" style={{ fontSize: 9, marginLeft: 4 }} />
        </button>
        {location?.town && <button className={`pill ${scope === 'town' ? 'active' : ''}`} onClick={() => setScope('town')}>Near me</button>}
        {location?.province && <button className={`pill ${scope === 'province' ? 'active' : ''}`} onClick={() => setScope('province')}>{location.province}</button>}
        <button className={`pill ${scope === 'all' ? 'active' : ''}`} onClick={() => setScope('all')}>All South Africa</button>
      </div>

      {/* Hero */}
      <div className="tradehub-hero" style={{ background: 'var(--ink2)', padding: '20px 20px 30px' }}>
        <div style={{ position: 'absolute', right: -40, top: -40, width: 180, height: 180, borderRadius: '50%', background: 'radial-gradient(circle,rgba(233,168,32,.15),transparent 70%)' }} />
        <div style={{ fontSize: 11, color: 'var(--gold)', fontWeight: 600, letterSpacing: '.1em', textTransform: 'uppercase', marginBottom: 8 }}>
          <span className="live-dot" style={{ marginRight: 6 }} />
          {stats ? `${stats.listings} listings across South Africa` : 'Loading…'}
        </div>
        <div style={{ fontFamily: 'Syne', fontSize: 24, fontWeight: 800, color: '#fff', lineHeight: 1.18, marginBottom: 6 }}>
          South Africa trades here.<br />Connect, discover and grow.
        </div>
        <div style={{ fontSize: 13, color: 'rgba(255,255,255,.55)', lineHeight: 1.5, marginBottom: 14 }}>
          Discover local deals, support businesses and trade with communities in all nine provinces.
        </div>
        {stats && (
          <div style={{ display: 'flex', gap: 20, marginBottom: 16 }}>
            {[['🏃', stats.runners, 'Runners online'], ['⚡', stats.flash, 'Flash sales'], ['🛡️', stats.zones, 'Meet-up suggestions']].map(([e, n, l]) => (
              <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ fontFamily: 'Syne', fontSize: 16, fontWeight: 800, color: 'var(--gold)' }}>{n}</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,.5)', lineHeight: 1.3 }}>{l}</div>
              </div>
            ))}
          </div>
        )}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {[['🛡️', 'Public Meet-up Suggestions'], ['🔒', 'Voucher Escrow'], ['🧾', 'Digital Receipts']].map(([i, t]) => (
            <div key={t} style={{ background: 'rgba(255,255,255,.08)', border: '.5px solid rgba(255,255,255,.2)', borderRadius: 20, padding: '5px 12px', fontSize: 11, color: 'rgba(255,255,255,.8)', display: 'flex', alignItems: 'center', gap: 5 }}>
              {i} {t}
            </div>
          ))}
        </div>
      </div>

      {/* Search */}
      <form onSubmit={doSearch} style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '12px 20px', background: '#fff', borderRadius: 10, border: '1px solid var(--border)', padding: '0 14px', height: 44 }}>
        <i className="fas fa-search" style={{ color: 'var(--muted)', fontSize: 15 }} />
        <input value={search} onChange={e => setSearch(e.target.value)} style={{ flex: 1, border: 'none', outline: 'none', fontFamily: 'DM Sans', fontSize: 14, color: 'var(--text)', background: 'transparent' }} placeholder={t('home.searchIn', { section: placeName })} />
        <button type="submit" style={{ background: 'var(--clay)', color: '#fff', border: 'none', borderRadius: 7, padding: '4px 10px', fontSize: 12, cursor: 'pointer', fontFamily: 'Syne', fontWeight: 700 }}>{t('common.search')}</button>
        <button type="button" onClick={() => nav('/search')} aria-label={t('common.filters')} style={{ background: 'var(--sand)', color: 'var(--text2)', border: 'none', borderRadius: 7, width: 30, height: 28, cursor: 'pointer' }}><i className="fas fa-sliders-h" /></button>
      </form>

      {/* Categories */}
      <div className="sec-head"><div className="sec-title">{t('home.browse')}</div></div>
      <div style={{ display: 'flex', gap: 10, padding: '0 20px 16px', overflowX: 'auto' }} className="h-scroll">
        {CATS.map(({ emoji, label, cat }) => (
          <div key={label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, cursor: 'pointer', flexShrink: 0 }}
            onClick={() => nav(cat ? `/search?category=${encodeURIComponent(cat)}` : '/search')}>
            <div style={{ width: 56, height: 56, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, border: '1px solid var(--border2)', background: 'var(--clay-lt)' }}>{emoji}</div>
            <div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 500, whiteSpace: 'nowrap' }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Nearby Listings */}
      <div className="sec-head">
        <div className="sec-title">{scope === 'all' ? 'Latest listings' : t('home.nearby')} · {placeName}</div>
        <button className="sec-action" onClick={load}>{t('common.refresh')}</button>
      </div>
      {loading ? <Spinner /> : listings.length === 0 ? <EmptyState emoji="🏚️" message={t('home.empty')} /> : (
        <div className="h-scroll" style={{ paddingBottom: 4 }}>
          {listings.map(l => <ListingCard key={l.id} listing={l} />)}
        </div>
      )}

      {/* Runner Banner */}
      <div onClick={() => nav('/runners')} style={{ margin: '8px 20px', background: 'var(--green)', borderRadius: 'var(--radius)', padding: 16, position: 'relative', overflow: 'hidden', cursor: 'pointer' }}>
        <div style={{ position: 'absolute', right: 14, bottom: -4, fontSize: 42, opacity: .3 }}>🚴</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <span className="live-dot" />
          <div style={{ fontFamily: 'Syne', fontSize: 14, fontWeight: 700, color: '#fff' }}>Runner Network — LIVE</div>
        </div>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,.65)', marginBottom: 10 }}>{stats?.runners || 0} runners active · Avg delivery 12 min</div>
        <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap' }}>
          {['🚴 Bicycle', '🏃 On foot', '⏱ Avg 12 min', '→ Book one'].map(t => (
            <div key={t} style={{ background: 'rgba(255,255,255,.15)', borderRadius: 20, padding: '4px 10px', fontSize: 11, color: '#fff' }}>{t}</div>
          ))}
        </div>
      </div>

      {/* Flash Sales */}
      {flash.length > 0 && <>
        <div className="sec-head">
          <div className="sec-title">⚡ Flash sales — ends soon</div>
          <button className="sec-action" onClick={() => nav('/') }>See all</button>
        </div>
        <div className="h-scroll" style={{ paddingBottom: 4 }}>
          {flash.map(l => <FlashCard key={l.id} listing={l} />)}
        </div>
      </>}

      {/* Safe Zones teaser */}
      <div className="sec-head">
        <div className="sec-title">Public Meet-up Suggestions</div>
        <button className="sec-action" onClick={() => nav('/zones')}>Map view</button>
      </div>
      <div style={{ margin: '0 20px 8px', border: '1px solid var(--green-lt)', background: 'var(--green-pale)', borderRadius: 'var(--radius)', padding: 14 }}>
        <div style={{ fontFamily: 'Syne', fontSize: 13, fontWeight: 700, color: 'var(--green)', display: 'flex', alignItems: 'center', gap: 7, marginBottom: 10 }}>
          🛡️ Suggested public meet-up places
        </div>
        {[['Shopping centres and malls', 'MALL'], ['Police station car parks', 'POLICE'], ['Busy petrol stations', 'PETROL']].map(([n, type]) => (
          <div key={n} onClick={() => nav('/zones')} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '9px 12px', background: '#fff', borderRadius: 10, marginBottom: 6, cursor: 'pointer', border: '.5px solid var(--border2)' }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)' }}>{n}</div>
            <span className="badge badge-green" style={{ fontSize: 9 }}>{type}</span>
          </div>
        ))}
      </div>

      <div style={{ height: 16 }} />
    </>
  )
}
