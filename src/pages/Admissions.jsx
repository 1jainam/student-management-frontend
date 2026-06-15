import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { Plus, Search } from 'react-feather'
import api from '../api'
import PageHeader from '../components/PageHeader'


const MOCK = [
  { id: 1, name: 'Riya Shah', email: 'riya@example.com', course: 'B.Tech CSE', batch: '2024-28', status: 'Approved', applied_on: '2024-06-10' },
  { id: 2, name: 'Arjun Patel', email: 'arjun@example.com', course: 'MBA', batch: '2024-26', status: 'Pending', applied_on: '2024-06-09' },
  { id: 3, name: 'Priya Mehta', email: 'priya@example.com', course: 'BBA', batch: '2024-27', status: 'Approved', applied_on: '2024-06-08' },
  { id: 4, name: 'Rahul Desai', email: 'rahul@example.com', course: 'MCA', batch: '2024-26', status: 'Under Review', applied_on: '2024-06-07' },
  { id: 5, name: 'Sneha Joshi', email: 'sneha@example.com', course: 'B.Com', batch: '2024-27', status: 'Rejected', applied_on: '2024-06-06' },
]

const STATUS_COLORS = { Approved: ['#e6f7f2', '#0f9e6e'], Pending: ['#fff8e6', '#f7b731'], 'Under Review': ['#eef0fb', '#405189'], Rejected: ['#fdecea', '#e53935'] }

export default function Admissions() {
  const [data, setData] = useState([])
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', course: '', batch: '' })

  useEffect(() => {
    api.get('/admissions').then(r => setData(r.data.data || r.data))
      .catch(() => setData(MOCK))
  }, [])

  const filtered = data.filter(d => {
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase()) || d.course.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'All' || d.status === filter
    return matchSearch && matchFilter
  })

  const handleAdd = async e => {
    e.preventDefault()
    try {
      const res = await api.post('/admissions', form)
      setData([res.data, ...data])
      toast.success('Admission added!')
    } catch {
      setData([{ id: Date.now(), ...form, status: 'Pending', applied_on: new Date().toISOString().slice(0, 10) }, ...data])
      toast.success('Admission added (mock)!')
    }
    setShowModal(false)
    setForm({ name: '', email: '', course: '', batch: '' })
  }

  const handleStatusChange = async (id, status) => {
    try { await api.patch(`/admissions/${id}`, { status }) } catch {}
    setData(data.map(d => d.id === id ? { ...d, status } : d))
    toast.success('Status updated!')
  }

  return (
    <div>
      <PageHeader title="Admissions" subtitle="Manage student applications">
        <button className="btn btn-sm text-white d-flex align-items-center gap-1"
          style={{ background: '#405189' }} onClick={() => setShowModal(true)}>
          <Plus size={14} /> New Admission
        </button>
      </PageHeader>

      {/* Filters */}
      <div className="card border-0 shadow-sm mb-3">
        <div className="card-body py-2 d-flex align-items-center gap-3 flex-wrap">
          <div className="d-flex align-items-center gap-2 rounded px-2 py-1" style={{ background: '#f3f3f9', minWidth: '220px' }}>
            <Search size={14} style={{ color: '#aaa' }} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name or course..."
              style={{ border: 'none', background: 'transparent', outline: 'none', fontSize: '13px', width: '100%' }} />
          </div>
          {['All', 'Approved', 'Pending', 'Under Review', 'Rejected'].map(s => (
            <button key={s} onClick={() => setFilter(s)}
              className="btn btn-sm"
              style={{ background: filter === s ? '#405189' : '#f3f3f9', color: filter === s ? '#fff' : '#666', fontSize: '12px' }}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="card border-0 shadow-sm">
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead>
              <tr><th>#</th><th>Student</th><th>Course</th><th>Batch</th><th>Applied On</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {filtered.map((d, i) => {
                const [bg, color] = STATUS_COLORS[d.status] || ['#f3f3f9', '#666']
                return (
                  <tr key={d.id}>
                    <td>{i + 1}</td>
                    <td>
                      <div className="fw-semibold" style={{ fontSize: '13px' }}>{d.name}</div>
                      <div className="text-muted" style={{ fontSize: '11px' }}>{d.email}</div>
                    </td>
                    <td>{d.course}</td>
                    <td>{d.batch}</td>
                    <td>{d.applied_on}</td>
                    <td><span className="status-badge" style={{ background: bg, color }}>{d.status}</span></td>
                    <td>
                      <select className="form-select form-select-sm" style={{ fontSize: '12px', width: '130px' }}
                        value={d.status} onChange={e => handleStatusChange(d.id, e.target.value)}>
                        {Object.keys(STATUS_COLORS).map(s => <option key={s}>{s}</option>)}
                      </select>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal show d-block" style={{ background: 'rgba(0,0,0,0.4)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow-lg">
              <div className="modal-header border-0">
                <h6 className="modal-title fw-bold">New Admission</h6>
                <button className="btn-close" onClick={() => setShowModal(false)} />
              </div>
              <form onSubmit={handleAdd}>
                <div className="modal-body">
                  {[['name', 'Full Name', 'text'], ['email', 'Email', 'email'], ['course', 'Course', 'text'], ['batch', 'Batch Year', 'text']].map(([k, l, t]) => (
                    <div className="mb-3" key={k}>
                      <label className="form-label fw-semibold" style={{ fontSize: '13px' }}>{l}</label>
                      <input type={t} className="form-control form-control-sm" required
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
