import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { useLang } from '../context/LanguageContext'
import { whatsappLink, whatsappShareLink, telLink, openExternal } from '../utils/contact'

const btn = (bg, color, border) => ({
  flex: 1, height: 44, borderRadius: 12, border: border || 'none', background: bg, color, cursor: 'pointer',
  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, fontFamily: 'Syne', fontSize: 12, fontWeight: 700,
})

// WhatsApp contact + call + WhatsApp share. `phone` is only provided by the API to signed-in users.
export default function ContactActions({ phone, contactText, shareText, hideContact = false }) {
  const nav = useNavigate()
  const { user } = useAuth()
  const toast = useToast()
  const { t } = useLang()

  function needPhone() {
    if (!user) { toast('🔒', t('contact.signIn'), ''); nav('/login'); return true }
    if (!phone) { toast('⚠️', t('contact.noPhone'), ''); return true }
    return false
  }

  return (
    <div style={{ display: 'flex', gap: 8 }}>
      {!hideContact && <>
        <button type="button" style={btn('#25D366', '#fff')} onClick={() => { if (!needPhone()) openExternal(whatsappLink(phone, contactText)) }}>
          <i className="fab fa-whatsapp" style={{ fontSize: 18 }} /> {t('contact.whatsapp')}
        </button>
        <button type="button" style={btn('#fff', 'var(--green)', '1.5px solid var(--green)')} onClick={() => { if (!needPhone()) window.location.href = telLink(phone) }}>
          <i className="fas fa-phone" style={{ fontSize: 14 }} /> {t('contact.call')}
        </button>
      </>}
      <button type="button" style={btn('var(--sand)', 'var(--text2)', '1px solid var(--border)')} onClick={() => openExternal(whatsappShareLink(shareText))}>
        <i className="fas fa-share-alt" style={{ fontSize: 14 }} /> {t('contact.share')}
      </button>
    </div>
  )
}
