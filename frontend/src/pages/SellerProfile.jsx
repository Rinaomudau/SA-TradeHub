import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { usersAPI } from '../api'
import { ListingCard, Spinner, EmptyState } from '../components/UI'
import ContactActions from '../components/ContactActions'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LanguageContext'
import { placeLabel } from '../data/locations'

function parseDate(s) {
  if (!s) return null
  const d = new Date(String(s).includes('T') ? s : String(s).replace(' ', 'T') + 'Z')
  return isNaN(d) ? null : d
}

export default function SellerProfile() {
  const { id } = useParams()
  const nav = useNavigate()
  const { user: me } = useAuth()
  const { t } = useLang()
  const [data, setData] = useState(null)
  const [state, setState] = useState('loading') // loading | ok | missing

  useEffect(() => {
    setState('loading')
    usersAPI.getSeller(id)
      .then(r => { setData(r.data); setState('ok') })
      .catch(() => setState('missing'))
  }, [id, me?.id])

  const header = (
    <div className="topbar">
      <button className="icon-btn" onClick={() => nav(-1)} aria-label="Back"><i className="fas fa-arrow-left" /></button>
      <div className="brand" style={{ fontSize: 16 }}>{t('seller.title')}</div>
      <div style={{ width: 36 }} />
    </div>
  )

  if (state === 'loading') return <>{header}<Spinner /></>
  if (state === 'missing') return <>{header}<EmptyState emoji="🙈" message={t('seller.notFound')} /></>

  const { user: s, listings, reviews } = data
  const since = parseDate(s.created_at)
  const sinceText = since ? since.toLocaleDateString('en-ZA', { month: 'long', year: 'numeric' }) : ''
  const isMe = me?.id === s.id
  const url = `${window.location.origin}/seller/${s.id}`

  return (
    <div>
      {header}
      <div className="tradehub-hero" style={{ background: 'var(--ink2)', padding: '22px 20px 26px', textAlign: 'center' }}>
        <div className="avatar avatar-lg" style={{ margin: '0 auto 12px' }}>{s.avatar_initials}</div>
        <div style={{ fontFamily: 'Syne', fontSize: 20, fontWeight: 800, color: '#fff', marginBottom: 4 }}>{s.name}</div>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,.55)', marginBottom: 10 }}>
          📍 {placeLabel(s.section, s.province)}{sinceText ? ` · ${t('seller.member', { date: sinceText })}` : ''}
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
          {s.is_verified ? <span className="badge badge-green">{t('seller.verified')}</span> : null}
          {s.is_runner ? <span className="badge badge-gold">{t('seller.runner')}</span> : null}
          <span className="badge badge-night">{s.rating ? `⭐ ${Number(s.rating).toFixed(1)}` : '⭐ —'}</span>
          <span className="badge badge-night">{t('seller.sales', { n: s.total_sales })}</span>
        </div>
        <ContactActions
          phone={s.phone}
          hideContact={isMe}
          contactText={t('contact.msgSeller', { name: s.name })}
          shareText={t('contact.shareSeller', { name: s.name, url })}
        />
      </div>

      <div className="sec-head"><div className="sec-title">{t('seller.listings')} ({listings.length})</div></div>
      {listings.length === 0
        ? <EmptyState emoji="🛍️" message={t('seller.noListings')} />
        : <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, padding: '0 20px 8px' }}>
            {listings.map(l => <ListingCard key={l.id} listing={l} />)}
          </div>}

      <div className="sec-head"><div className="sec-title">{t('seller.reviews')} ({reviews.length})</div></div>
      <div style={{ padding: '0 20px 24px' }}>
        {reviews.length === 0
          ? <div style={{ fontSize: 13, color: 'var(--muted)', padding: '6px 0' }}>{t('seller.noReviews')}</div>
          : reviews.map(r => (
            <div key={r.id} className="card" style={{ padding: 12, marginBottom: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: r.comment ? 6 : 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>{r.reviewer_name}</div>
                <span className="stars" style={{ fontSize: 12 }}>{'★'.repeat(Math.max(0, Math.min(5, r.rating)))}</span>
              </div>
              {r.comment && <div style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.5 }}>{r.comment}</div>}
            </div>
          ))}
      </div>
    </div>
  )
}
