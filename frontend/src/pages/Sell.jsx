// Sell.jsx
import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { listingsAPI } from '../api'
import { useToast } from '../context/ToastContext'
import { useLang } from '../context/LanguageContext'

const CATS = ['Food', 'Electronics', 'Fashion', 'Services', 'Furniture', 'Education', 'Beauty', 'Other']
import LocationFields from '../components/LocationFields'
import { useUserLocation } from '../context/LocationContext'
const EMOJIS = { Food: '🍖', Electronics: '📱', Fashion: '👗', Services: '🔧', Furniture: '🪑', Education: '📚', Beauty: '💅', Other: '📦' }

export function Sell() {
  const nav = useNavigate()
  const toast = useToast()
  const { t } = useLang()
  const { location } = useUserLocation()
  const fileRef = useRef(null)
  const [photo, setPhoto] = useState({ preview: null, url: null, uploading: false })
  useEffect(() => () => { if (photo.preview) URL.revokeObjectURL(photo.preview) }, [photo.preview])
  const [form, setForm] = useState({ title: '', description: '', price: '', category: 'Electronics', condition: 'Good', section: location?.town || '', province: location?.province || '', is_flash_sale: false, flash_hours: 4 })
  const [saving, setSaving] = useState(false)

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  async function pickPhoto(e) {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) return toast('⚠️', 'Wrong file type', 'Use a JPG, PNG or WebP photo')
    if (file.size > 5 * 1024 * 1024) return toast('⚠️', 'Photo too large', 'Max size is 5MB')
    setPhoto({ preview: URL.createObjectURL(file), url: null, uploading: true })
    try {
      const r = await listingsAPI.uploadPhoto(file)
      setPhoto(p => ({ ...p, url: r.data.url, uploading: false }))
    } catch (err) {
      setPhoto({ preview: null, url: null, uploading: false })
      toast('❌', 'Upload failed', err.response?.data?.error || 'Could not upload photo')
    }
  }

  async function submit(e) {
    e.preventDefault()
    if (photo.uploading) return toast('⏳', 'Please wait', t('sell.uploading'))
    if (!form.title || !form.price) return toast('⚠️', 'Missing fields', 'Title and price are required')
    if (!form.province || !form.section.trim()) return toast('⚠️', 'Location needed', 'Choose the province and town where the item is')
    setSaving(true)
    try {
      await listingsAPI.create({ ...form, price: parseFloat(form.price), emoji: EMOJIS[form.category] || '📦', image_url: photo.url || undefined })
      toast('🎉', 'Listing posted!', 'Your item is now live')
      setTimeout(() => nav('/'), 1200)
    } catch (e) {
      toast('❌', 'Error', e.response?.data?.error || 'Could not post listing')
    } finally { setSaving(false) }
  }

  return (
    <div>
      <div style={{ background: 'var(--ink)', padding: '18px 20px 16px' }}>
        <div style={{ fontFamily: 'Syne', fontSize: 20, fontWeight: 800, color: '#fff', marginBottom: 4 }}>{t('sell.title')}</div>
        <div style={{ fontSize: 13, color: 'rgba(255,255,255,.5)' }}>{t('sell.sub')}</div>
      </div>
      <form onSubmit={submit} style={{ padding: 20 }}>
        <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" onChange={pickPhoto} style={{ display: 'none' }} />
        <div role="button" tabIndex={0} onClick={() => fileRef.current?.click()} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') fileRef.current?.click() }}
          style={{ border: photo.preview ? '1px solid var(--border)' : '2px dashed var(--border)', borderRadius: 'var(--radius)', height: 160, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, cursor: 'pointer', background: '#fff', marginBottom: 16, position: 'relative', overflow: 'hidden' }}>
          {photo.preview ? (
            <>
              <img src={photo.preview} alt="Preview" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: photo.uploading ? .5 : 1 }} />
              <span style={{ position: 'absolute', bottom: 8, left: 8, right: 8, textAlign: 'center', background: 'rgba(14,21,48,.7)', color: '#fff', borderRadius: 8, fontSize: 12, padding: '4px 8px', fontWeight: 500 }}>
                {photo.uploading ? t('sell.uploading') : t('sell.changePhoto')}
              </span>
            </>
          ) : (
            <>
              <i className="fas fa-camera" style={{ fontSize: 28, color: 'var(--border)' }} />
              <span style={{ fontSize: 13, color: 'var(--muted)', fontWeight: 500 }}>{t('sell.addPhoto')}</span>
              <span style={{ fontSize: 11, color: 'var(--muted2)' }}>JPG, PNG, WebP · max 5MB</span>
            </>
          )}
        </div>

        <div className="form-group">
          <label className="form-label">{t('sell.itemTitle')}</label>
          <input className="form-input" value={form.title} onChange={e => set('title', e.target.value)} placeholder="e.g. Samsung A14 — good condition" required />
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <div className="form-group" style={{ flex: 1 }}>
            <label className="form-label">{t('sell.price')}</label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', fontFamily: 'Syne', fontSize: 15, fontWeight: 700, color: 'var(--muted)' }}>R</span>
              <input className="form-input" style={{ paddingLeft: 30 }} type="number" value={form.price} onChange={e => set('price', e.target.value)} placeholder="0" required />
            </div>
          </div>
          <div className="form-group" style={{ flex: 1 }}>
            <label className="form-label">{t('sell.condition')}</label>
            <select className="form-input" value={form.condition} onChange={e => set('condition', e.target.value)}>
              {['New', 'Good', 'Fair', 'For parts'].map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">{t('sell.description')}</label>
          <textarea className="form-input" value={form.description} onChange={e => set('description', e.target.value)} placeholder="Describe your item…" />
        </div>
        <div className="form-group">
          <label className="form-label">{t('sell.category')}</label>
          <select className="form-input" value={form.category} onChange={e => set('category', e.target.value)}>
            {CATS.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <LocationFields province={form.province} town={form.section} onChange={l => setForm(f => ({ ...f, province: l.province, section: l.town }))} />

        <div className="form-group">
          <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
            <input type="checkbox" checked={form.is_flash_sale} onChange={e => set('is_flash_sale', e.target.checked)} style={{ width: 16, height: 16, accentColor: 'var(--clay)' }} />
            {t('sell.flash')}
          </label>
          {form.is_flash_sale && (
            <select className="form-input" style={{ marginTop: 8 }} value={form.flash_hours} onChange={e => set('flash_hours', e.target.value)}>
              {[1,2,4,6,12,24].map(h => <option key={h} value={h}>Ends in {h} hour{h>1?'s':''}</option>)}
            </select>
          )}
        </div>

        <button className="btn btn-primary" type="submit" disabled={saving || photo.uploading}>
          {saving ? '⏳ Posting…' : <><i className="fas fa-check" style={{ color: '#fff', fontSize: 16 }} /> {t('sell.post')}</>}
        </button>
      </form>
      <div style={{ height: 16 }} />
    </div>
  )
}

export default Sell
