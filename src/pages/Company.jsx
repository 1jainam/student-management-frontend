import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { Plus, Briefcase } from 'react-feather'
import api from '../api'
import PageHeader from '../Components/PageHeader'

const MOCK = [
  { id: 1, name: 'Infosys Ltd.', sector: 'IT', contact: 'hr@infosys.com', placements: 24, visits: 3, status: 'Active' },
  { id: 2, name: 'Deloitte India', sector: 'Consulting', contact: 'campus@deloitte.com', placements: 18, visits: 2, status: 'Active' },
  { id: 3, name: 'HDFC Bank', sector: 'Finance', contact: 'campus@hdfc.com', placements: 12, visits: 1, status: 'Active' },
  { id: 4, name: 'Wipro Technologies', sector: 'IT', contact: 'hr@wipro.com', placements: 20, visits: 2, status: 'Inactive' },
]

export default function Company() {
  const [companies, setCompanies] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({ name: '', sector: '', contact: '' })

  useEffect(() => {
    api.get('/companies').then(r => setCompanies(r.data.data || r.data))
      .catch(() => setCompanies(MOCK))
  }, [])

  const handleAdd = async e => {
    e.preventDefault()
    try {
      const res = await api.post('/companies', form)
      setCompanies([res.data, ...companies])
    } catch {
      setCompanies([{ id: Date.now(), ...form, placements: 0, visits: 0, status: 'Active' }, ...companies])
    }
    toast.success('Company added!')
    setShowModal(false)
    setForm({ name: '', sector: '', contact: '' })
  }

  return (
    <div>
      <PageHeader title="Company" subtitle="Manage placement companies and partnerships">
        <button className="btn btn-sm text-white d-flex align-items-center gap-1"
          style={{ background: '#405189' }} onClick={() => setShowModal(true)}>
          <Plus size={14} /> Add Company
        </button>
      </PageHeader>

      <div className="row g-3">
        {companies.map(c => (
          <div className="col-md-6 col-xl-3" key={c.id}>
            <div className="card border-0 shadow-sm hover-card h-100">
              <div className="card-body">
                <div className="d-flex align-items-center gap-3 mb-3">
                  <div className="rounded d-flex align-items-center justify-content-center"
                    style={{ width: '44px', height: '44px', background: '#eef0fb', color: '#405189' }}>
                    <Briefcase size={18} />
                  </div>
                  <div>
                    <div className="fw-semibold" style={{ fontSize: '14px' }}>{c.name}</div>
                    <div className="text-muted" style={{ fontSize: '12px' }}>{c.sector}</div>
                  </div>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <div className="text-center">
                    <div className="fw-bold" style={{ color: '#405189' }}>{c.placements}</div>
                    <div style={{ fontSize: '11px', color: '#888' }}>Placements</div>
                  </div>
                  <div className="text-center">
                    <div className="fw-bold" style={{ color: '#0ab39c' }}>{c.visits}</div>
                    <div style={{ fontSize: '11px', color: '#888' }}>Campus Visits</div>
                  </div>
                  <div className="text-center">
                    <span className="status-badge" style={{ background: c.status === 'Active' ? '#e6f7f2' : '#fdecea', color: c.status === 'Active' ? '#0f9e6e' : '#e53935' }}>{c.status}</span>
                  </div>
                </div>
                <div style={{ fontSize: '12px', color: '#888', borderTop: '1px solid #f0f0f0', paddingTop: '8px' }}>{c.contact}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal show d-block" style={{ background: 'rgba(0,0,0,0.4)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow-lg">
              <div className="modal-header border-0">
                <h6 className="modal-title fw-bold">Add Company</h6>
                <button className="btn-close" onClick={() => setShowModal(false)} />
              </div>
              <form onSubmit={handleAdd}>
                <div className="modal-body">
                  {[['name', 'Company Name'], ['sector', 'Sector / Industry'], ['contact', 'HR Contact Email', 'email']].map(([k, l, t]) => (
                    <div className="mb-3" key={k}>
                      <label className="form-label fw-semibold" style={{ fontSize: '13px' }}>{l}</label>
                      <input type={t || 'text'} className="form-control form-control-sm" required
                        value={form[k]} onChange={e => setForm({ ...form, [k]: e.target.value })} />
                    </div>
                  ))}
                </div>
                <div className="modal-footer border-0">
                  <button type="button" className="btn btn-sm btn-light" onClick={() => setShowModal(false)}>Cancel</button>
                  <button type="submit" className="btn btn-sm text-white" style={{ background: '#405189' }}>Add</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
