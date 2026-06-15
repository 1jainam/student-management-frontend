import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { Plus, HelpCircle } from 'react-feather'
import api from '../api'
import PageHeader from '../Components/PageHeader'
import StatCard from '../Components/StatCard'

const MOCK = [
  { id: 1, title: 'Fee receipt not received', student: 'Riya Shah', category: 'Finance', priority: 'High', status: 'Open', created_at: '2024-06-10' },
  { id: 2, title: 'Cannot access LMS portal', student: 'Arjun Patel', category: 'Technical', priority: 'Medium', status: 'In Progress', created_at: '2024-06-09' },
  { id: 3, title: 'Wrong marks entered in result', student: 'Priya Mehta', category: 'Academic', priority: 'High', status: 'Resolved', created_at: '2024-06-08' },
  { id: 4, title: 'Hostel room allocation issue', student: 'Rahul Desai', category: 'Admin', priority: 'Low', status: 'Open', created_at: '2024-06-07' },
  { id: 5, title: 'Library card not issued', student: 'Sneha Joshi', category: 'Admin', priority: 'Low', status: 'Closed', created_at: '2024-06-06' },
]

const P_COLORS = { High: ['#fdecea', '#e53935'], Medium: ['#fff8e6', '#f7b731'], Low: ['#e6f7f2', '#0f9e6e'] }
const S_COLORS = { Open: ['#eef0fb', '#405189'], 'In Progress': ['#fff8e6', '#f7b731'], Resolved: ['#e6f7f2', '#0f9e6e'], Closed: ['#f3f3f9', '#666'] }

export default function Support() {
  const [tickets, setTickets] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({ title: '', student: '', category: 'Finance', priority: 'Medium' })

  useEffect(() => {
    api.get('/support/tickets').then(r => setTickets(r.data.data || r.data))
      .catch(() => setTickets(MOCK))
  }, [])

  const handleAdd = async e => {
    e.preventDefault()
    try {
      const res = await api.post('/support/tickets', form)
      setTickets([res.data, ...tickets])
    } catch {
      setTickets([{ id: Date.now(), ...form, status: 'Open', created_at: new Date().toISOString().slice(0, 10) }, ...tickets])
    }
    toast.success('Ticket created!')
    setShowModal(false)
    setForm({ title: '', student: '', category: 'Finance', priority: 'Medium' })
  }

  const updateStatus = async (id, status) => {
    try { await api.patch(`/support/tickets/${id}`, { status }) } catch {}
    setTickets(tickets.map(t => t.id === id ? { ...t, status } : t))
    toast.success('Ticket updated!')
  }

  const counts = { open: tickets.filter(t => t.status === 'Open').length, inProgress: tickets.filter(t => t.status === 'In Progress').length, resolved: tickets.filter(t => t.status === 'Resolved').length }

  return (
    <div>
      <PageHeader title="Support" subtitle="Student helpdesk and ticket management">
        <button className="btn btn-sm text-white d-flex align-items-center gap-1"
          style={{ background: '#405189' }} onClick={() => setShowModal(true)}>
          <Plus size={14} /> New Ticket
        </button>
      </PageHeader>

      <div className="row g-3 mb-4">
        <div className="col-sm-4"><StatCard label="Open Tickets" value={counts.open} icon={<HelpCircle size={20} />} color="#405189" bg="#eef0fb" /></div>
        <div className="col-sm-4"><StatCard label="In Progress" value={counts.inProgress} icon={<HelpCircle size={20} />} color="#f7b731" bg="#fff8e6" /></div>
        <div className="col-sm-4"><StatCard label="Resolved" value={counts.resolved} icon={<HelpCircle size={20} />} color="#0f9e6e" bg="#e6f7f2" /></div>
      </div>

      <div className="card border-0 shadow-sm">
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead><tr><th>#</th><th>Ticket</th><th>Student</th><th>Category</th><th>Priority</th><th>Created</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {tickets.map((t, i) => {
                const [pbg, pc] = P_COLORS[t.priority] || ['#f3f3f9', '#666']
                const [sbg, sc] = S_COLORS[t.status] || ['#f3f3f9', '#666']
                return (
                  <tr key={t.id}>
                    <td>#{String(t.id).padStart(4, '0')}</td>
                    <td className="fw-semibold" style={{ maxWidth: '200px' }}>{t.title}</td>
                    <td>{t.student}</td>
                    <td>{t.category}</td>
                    <td><span className="status-badge" style={{ background: pbg, color: pc }}>{t.priority}</span></td>
                    <td>{t.created_at}</td>
                    <td><span className="status-badge" style={{ background: sbg, color: sc }}>{t.status}</span></td>
                    <td>
                      <select className="form-select form-select-sm" style={{ fontSize: '12px', width: '120px' }}
                        value={t.status} onChange={e => updateStatus(t.id, e.target.value)}>
                        {['Open', 'In Progress', 'Resolved', 'Closed'].map(s => <option key={s}>{s}</option>)}
                      </select>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="modal show d-block" style={{ background: 'rgba(0,0,0,0.4)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow-lg">
              <div className="modal-header border-0">
                <h6 className="modal-title fw-bold">Create Ticket</h6>
                <button className="btn-close" onClick={() => setShowModal(false)} />
              </div>
              <form onSubmit={handleAdd}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label fw-semibold" style={{ fontSize: '13px' }}>Issue Title</label>
                    <input className="form-control form-control-sm" required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-semibold" style={{ fontSize: '13px' }}>Student Name</label>
                    <input className="form-control form-control-sm" required value={form.student} onChange={e => setForm({ ...form, student: e.target.value })} />
                  </div>
                  <div className="row g-2">
                    <div className="col-6">
                      <label className="form-label fw-semibold" style={{ fontSize: '13px' }}>Category</label>
                      <select className="form-select form-select-sm" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                        {['Finance', 'Technical', 'Academic', 'Admin', 'Other'].map(c => <option key={c}>{c}</option>)}
                      </select>
                    </div>
                    <div className="col-6">
                      <label className="form-label fw-semibold" style={{ fontSize: '13px' }}>Priority</label>
                      <select className="form-select form-select-sm" value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })}>
                        {['High', 'Medium', 'Low'].map(p => <option key={p}>{p}</option>)}
                      </select>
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
