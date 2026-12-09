import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { useLang } from '../context/LanguageContext'
import TradeHubMark from '../components/TradeHubMark'

import LocationFields from '../components/LocationFields'
import { useUserLocation } from '../context/LocationContext'

export default function Register() {
  const nav = useNavigate()
  const { register } = useAuth()
  const toast = useToast()
  const { t } = useLang()
  const { location, setLocation } = useUserLocation()
  const [form, setForm] = useState({ name: '', phone: '', password: '', province: location?.province || '', section: location?.town || '' })
  const [loading, setLoading] = useState(false)

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  async function submit(e) {
    e.preventDefault()
    if (!form.province || !form.section.trim()) { toast('⚠️', 'Location needed', 'Choose your province and town'); return }
    if (form.password.length < 6) { toast('⚠️', 'Weak password', 'At least 6 characters required'); return }
    setLoading(true)
    try {
      await register(form)
      setLocation({ province: form.province, town: form.section })
      toast('🎉', 'Welcome to SA TradeHub!', 'Your account is ready')
      nav('/')
    } catch (err) {
      toast('❌', 'Registration failed', err.response?.data?.error || 'Try again')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100%', background: 'var(--ink)', display: 'flex', flexDirection: 'column' }}>
      <div className="tradehub-grid" style={{ padding: '32px 28px 24px', textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}><TradeHubMark size={52} /></div>
        <div style={{ fontFamily: 'Syne', fontSize: 24, fontWeight: 800, color: '#fff' }}>
          SA <span style={{ color: 'var(--gold)' }}>TRADEHUB</span>
        </div>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,.5)', marginTop: 4 }}>Your national marketplace, connecting all nine provinces</div>
      </div>

      <div style={{ background: 'var(--cream)', borderRadius: '24px 24px 0 0', flex: 1, padding: '28px 24px' }}>
        <div style={{ fontFamily: 'Syne', fontSize: 20, fontWeight: 800, color: 'var(--text)', marginBottom: 4 }}>{t('auth.create')}</div>
        <div style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 24 }}>{t('auth.createSub')}</div>

        <form onSubmit={submit}>
          <div className="form-group">
            <label className="form-label">{t('auth.fullName')}</label>
            <input className="form-input" placeholder="e.g. Rinao Mudau" value={form.name} onChange={e => set('name', e.target.value)} required />
          </div>
          <div className="form-group">
            <label className="form-label">{t('auth.phone')}</label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', fontSize: 13, color: 'var(--muted)', fontWeight: 600 }}>🇿🇦</span>
              <input className="form-input" style={{ paddingLeft: 40 }} type="tel" placeholder="082 123 4567" value={form.phone} onChange={e => set('phone', e.target.value)} required />
            </div>
          </div>
          <LocationFields province={form.province} town={form.section} onChange={l => setForm(f => ({ ...f, province: l.province, section: l.town }))} />
          <div className="form-group">
            <label className="form-label">{t('auth.password')}</label>
            <input className="form-input" type="password" placeholder="At least 6 characters" value={form.password} onChange={e => set('password', e.target.value)} required />
          </div>

          {/* Trust badges */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 18, flexWrap: 'wrap' }}>
            {['🛡️ Voucher Escrow', '✓ Verified badges', '🚴 Runner network'].map(b => (
              <div key={b} style={{ fontSize: 11, background: 'var(--green-pale)', color: 'var(--green)', borderRadius: 20, padding: '4px 10px', border: '.5px solid var(--green-lt)', fontWeight: 500 }}>{b}</div>
            ))}
          </div>

          <button className="btn btn-primary" type="submit" disabled={loading} style={{ opacity: loading ? .7 : 1 }}>
            {loading ? '⏳ Creating account…' : t('auth.createBtn')}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: 20, fontSize: 13, color: 'var(--muted)' }}>
          {t('auth.haveAccount')}{' '}
          <Link to="/login" style={{ color: 'var(--clay)', fontWeight: 700, textDecoration: 'none' }}>{t('auth.signInLink')}</Link>
        </div>
      </div>
    </div>
  )
}
