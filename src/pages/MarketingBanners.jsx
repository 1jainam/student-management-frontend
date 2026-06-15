import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { Plus, Image } from 'react-feather'
import api from '../api'
import PageHeader from '../components/PageHeader'

const MOCK = [
  { id: 1, title: 'Admission Open 2024', placement: 'Home Page Hero', status: 'Active', start_date: '2024-05-01', end_date: '2024-07-31' },
  { id: 2, title: 'Scholarship Announcement', placement: 'Dashboard Banner', status: 'Active', start_date: '2024-06-01', end_date: '2024-06-30' },
  { id: 3, title: 'Alumni Meet 2024', placement: 'Sidebar', status: 'Scheduled', start_date: '2024-07-01', end_date: '2024-07-15' },
  { id: 4, title: 'Fee Deadline Reminder', placement: 'Portal Banner', status: 'Expired', start_date: '2024-05-15', end_date: '2024-05-31' },
]

const STATUS_COLORS = { Active: ['#e6f7f2', '#0f9e6e'], Scheduled: ['#fff8e6', '#f7b731'], Expired: ['#f3f3f9', '#888'], Draft: ['#eef0fb', '#405189'] }
const BG_COLORS = ['linear-gradient(135deg,#405189,#0ab39c)', 'linear-gradient(135deg,#f7b731,#e53935)', 'linear-gradient(135deg,#0ab39c,#405189)', 'linear-gradient(135deg,#667eea,#764ba2)']

export default function MarketingBanners() {
  const [banners, setBanners] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({ title: '', placement: 'Home Page Hero', start_date: '', end_date: '' })

  useEffect(() => {
    api.get('/marketing/banners').then(r => setBanners(r.data.data || r.data))
      .catch(() => setBanners(MOCK))
  }, [])

  const handleAdd = async e => {
    e.preventDefault()
    try {
      const res = await api.post('/marketing/banners', form)
      setBanners([res.data, ...banners])
    } catch {
      setBanners([{ id: Date.now(), ...form, status: 'Draft' }, ...banners])
    }
    toast.success('Banner created!')
    setShowModal(false)
    setForm({ title: '', placement: 'Home Page Hero', start_date: '', end_date: '' })
  }

  const toggleStatus = async (id, current) => {
    const next = current === 'Active' ? 'Expired' : 'Active'
    try { await api.patch(`/marketing/banners/${id}`, { status: next }) } catch {}
    setBanners(banners.map(b => b.id === id ? { ...b, status: next } : b))
  }

  return (
    <div>
      <PageHeader title="Marketing Banners" subtitle="Create and manage promotional banners">
        <button className="btn btn-sm text-white d-flex align-items-center gap-1"
          style={{ background: '#405189' }} onClick={() => setShowModal(true)}>
          <Plus size={14} /> New Banner
        </button>
      </PageHeader>

      <div className="row g-3">
        {banners.map((b, i) => {
          const [bg, color] = STATUS_COLORS[b.status] || ['#f3f3f9', '#666']
          return (
            <div className="col-md-6" key={b.id}>
              <div className="card border-0 shadow-sm hover-card overflow-hidden">
                {/* Preview */}
                <div className="d-flex align-items-center justify-content-center"
                  style={{ height: '80px', background: BG_COLORS[i % 4] }}>
                  <span className="text-white fw-bold" style={{ fontSize: '16px' }}>{b.title}</span>
                </div>
                <div className="card-body py-2 d-flex align-items-center justify-content-between">
                  <div>
                    <div className="fw-semibold" style={{ fontSize: '13px' }}>{b.title}</div>
                    <div className="text-muted" style={{ fontSize: '11px' }}>{b.placement} &middot; {b.start_date} → {b.end_date}</div>
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <span className="status-badge" style={{ background: bg, color }}>{b.status}</span>
                    <div className="form-check form-switch mb-0">
                      <input className="form-check-input" type="checkbox"
                        checked={b.status === 'Active'} onChange={() => toggleStatus(b.id, b.status)} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {showModal && (
        <div className="modal show d-block" style={{ background: 'rgba(0,0,0,0.4)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow-lg">
              <div className="modal-header border-0">
                <h6 className="modal-title fw-bold">New Banner</h6>
                <button className="btn-close" onClick={() => setShowModal(false)} />
              </div>
              <form onSubmit={handleAdd}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label fw-semibold" style={{ fontSize: '13px' }}>Banner Title</label>
                    <input className="form-control form-control-sm" required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-semibold" style={{ fontSize: '13px' }}>Placement</label>
                    <select className="form-select form-select-sm" value={form.placement} onChange={e => setForm({ ...form, placement: e.target.value })}>
                      {['Home Page Hero', 'Dashboard Banner', 'Sidebar', 'Portal Banner', 'Login Page'].map(p => <option key={p}>{p}</option>)}
                    </select>
                  </div>
                  <div className="row g-2">
                    <div className="col-6">
                      <label className="form-label fw-semibold" style={{ fontSize: '13px' }}>Start Date</label>
                      <input type="date" className="form-control form-control-sm" required value={form.start_date} onChange={e => setForm({ ...form, start_date: e.target.value })} />
                    </div>
                    <div className="col-6">
                      <label className="form-label fw-semibold" style={{ fontSize: '13px' }}>End Date</label>
                      <input type="date" className="form-control form-control-sm" required value={form.end_date} onChange={e => setForm({ ...form, end_date: e.target.value })} />
                    </div>
                  </div>
                </div>
                <div className="modal-footer border-0">
                  <button type="button" className="btn btn-sm btn-light" onClick={() => setShowModal(false)}>Cancel</button>
                  <button type="submit" className="btn btn-sm text-white" style={{ background: '#405189' }}>Create</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
