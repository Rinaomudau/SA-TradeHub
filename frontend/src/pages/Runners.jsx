import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { runnersAPI } from '../api'
import { RunnerCard, Spinner, EmptyState } from '../components/UI'
import { useToast } from '../context/ToastContext'
import { useUserLocation } from '../context/LocationContext'

export default function Runners() {
  const nav = useNavigate()
  const toast = useToast()
  const { location, openPicker } = useUserLocation()
  const [runners, setRunners] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    runnersAPI.getAll().then(r => setRunners(r.data)).catch(() => setRunners([])).finally(() => setLoading(false))
  }, [])

  // Runners in the person's town come first
  const sameTown = r => location?.town && String(r.current_section || '').toLowerCase() === location.town.toLowerCase()
  const sorted = [...runners].sort((a, b) => Number(!!sameTown(b)) - Number(!!sameTown(a)) || (b.rating - a.rating))
  const nearby = sorted.filter(sameTown).length

  return (
    <div>
      <div className="topbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }} onClick={() => nav(-1)}>
          <i className="fas fa-arrow-left" style={{ color: '#fff', fontSize: 16 }} />
          <div className="brand" style={{ fontSize: 16 }}>Runner Network</div>
        </div>
        <button className="icon-btn"><i className="fas fa-sliders-h" /></button>
      </div>

      {/* Stylised map placeholder */}
      <div style={{ height: 220, background: 'var(--ink2)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.04) 1px,transparent 1px)', backgroundSize: '30px 30px' }} />
        <div style={{ position: 'absolute', top: '40%', width: '100%', height: 3, background: 'rgba(255,255,255,.07)' }} />
        <div style={{ position: 'absolute', top: '65%', width: '100%', height: 3, background: 'rgba(255,255,255,.07)' }} />
        <div style={{ position: 'absolute', left: '30%', height: '100%', width: 3, background: 'rgba(255,255,255,.07)' }} />
        <div style={{ position: 'absolute', left: '60%', height: '100%', width: 3, background: 'rgba(255,255,255,.07)' }} />
        {/* Runner dots */}
        {[['18%','32%','🚴'], ['45%','55%','🚴'], ['68%','28%','🏃'], ['72%','62%','🏃']].map(([l,t,e],i) => (
          <div key={i} style={{ position:'absolute', left:l, top:t, width:28, height:28, borderRadius:'50%', background:'var(--green)', border:'2.5px solid #fff', display:'flex', alignItems:'center', justifyContent:'center', fontSize:13, animation:`float${i} 3s ease-in-out infinite` }}>{e}</div>
        ))}
        <div style={{ position:'absolute', left:'50%', top:'44%', width:18, height:18, borderRadius:'50%', background:'var(--clay)', border:'2.5px solid #fff', boxShadow:'0 0 0 6px rgba(184,58,38,.2)' }} />
        <div style={{ position:'absolute', left:'47%', top:'36%', background:'var(--clay)', color:'#fff', fontSize:9, fontWeight:700, fontFamily:'Syne', padding:'2px 7px', borderRadius:8 }}>YOU</div>
        <div style={{ position:'absolute', bottom:12, left:0, right:0, display:'flex', justifyContent:'center' }}>
          <div style={{ background:'rgba(0,0,0,.5)', borderRadius:20, padding:'4px 14px', fontSize:11, color:'rgba(255,255,255,.7)' }}>Illustrative area view — not live GPS</div>
        </div>
      </div>
      <style>{`@keyframes float0{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}@keyframes float1{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}@keyframes float2{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}@keyframes float3{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}`}</style>

      <div style={{ background: 'var(--ink)', padding: '12px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontFamily: 'Syne', fontSize: 13, fontWeight: 700, color: '#fff', display:'flex', alignItems:'center', gap:6 }}><span className="live-dot" />{runners.length} runners active</div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,.5)' }}>{location?.town ? `${nearby} in ${location.town}` : 'All of South Africa'}</div>
        </div>
        <div style={{ background: 'var(--gold)', borderRadius: 8, padding: '4px 12px', fontFamily: 'Syne', fontSize: 12, fontWeight: 700, color: 'var(--ink)' }}>Avg 12 min</div>
      </div>

      <div style={{ fontFamily: 'Syne', fontSize: 15, fontWeight: 700, color: 'var(--text)', padding: '16px 20px 10px' }}>{location?.town ? `Runners in and near ${location.town}` : 'Available runners'}{!location && <button onClick={openPicker} style={{ marginLeft: 10, background: 'none', border: 'none', color: 'var(--clay)', fontWeight: 700, fontSize: 12, cursor: 'pointer' }}>Set location</button>}</div>
      <div style={{ padding: '0 20px 16px' }}>
        {loading ? <Spinner /> : sorted.length === 0 ? <EmptyState emoji="🏃" message="No runners online right now.\nCheck back soon!" /> :
          sorted.map(r => <RunnerCard key={r.id} runner={r} onHire={() => toast('🎉', 'Runner hired!', `${r.name} is on their way`)} />)}
      </div>
      {sorted.length > 0 && (
        <div style={{ margin: '0 20px 20px', height: 50, background: 'var(--green)', borderRadius: 'var(--radius)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, cursor: 'pointer' }}
          onClick={() => toast('🚴', 'Runner booked!', `${sorted[0]?.name} is on their way to the seller`)}>
          <i className="fas fa-bicycle" style={{ color: '#fff', fontSize: 18 }} />
          <span style={{ fontFamily: 'Syne', fontSize: 14, fontWeight: 700, color: '#fff' }}>Hire Nearest Runner — R{sorted[0]?.rate}</span>
        </div>
      )}
    </div>
  )
}
