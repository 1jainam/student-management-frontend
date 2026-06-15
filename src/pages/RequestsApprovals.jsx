import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { CheckSquare, Check, X } from 'react-feather'
import api from '../api'
import PageHeader from '../Components/PageHeader'
import StatCard from '../Components/StatCard'

const MOCK = [
  { id: 1, type: 'Leave Application', requester: 'Riya Shah', department: 'B.Tech CSE', date: '2024-06-10', status: 'Pending', details: 'Medical leave for 3 days' },
  { id: 2, type: 'Certificate Request', requester: 'Arjun Patel', department: 'MBA', date: '2024-06-09', status: 'Approved', details: 'Bonafide certificate' },
  { id: 3, type: 'Fee Waiver', requester: 'Priya Mehta', department: 'BBA', date: '2024-06-08', status: 'Pending', details: 'Request for 10% waiver' },
  { id: 4, type: 'Course Change', requester: 'Rahul Desai', department: 'MCA', date: '2024-06-07', status: 'Rejected', details: 'Transfer from CSE to IT' },
  { id: 5, type: 'Hostel Allotment', requester: 'Sneha Joshi', department: 'B.Com', date: '2024-06-06', status: 'Pending', details: 'Request for single occupancy' },
]

const STATUS_COLORS = { Pending: ['#fff8e6', '#f7b731'], Approved: ['#e6f7f2', '#0f9e6e'], Rejected: ['#fdecea', '#e53935'] }

export default function RequestsApprovals() {
  const [requests, setRequests] = useState([])
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    api.get('/requests').then(r => setRequests(r.data.data || r.data))
      .catch(() => setRequests(MOCK))
  }, [])

  const handleAction = async (id, status) => {
    try { await api.patch(`/requests/${id}`, { status }) } catch {}
    setRequests(requests.map(r => r.id === id ? { ...r, status } : r))
    toast.success(`Request ${status.toLowerCase()}!`)
  }

  const filtered = filter === 'All' ? requests : requests.filter(r => r.status === filter)
  const pending = requests.filter(r => r.status === 'Pending').length

  return (
    <div>
      <PageHeader title="Requests & Approvals" subtitle="Review and act on student requests" />

      <div className="row g-3 mb-4">
        <div className="col-sm-4"><StatCard label="Pending" value={pending} icon={<CheckSquare size={20} />} color="#f7b731" bg="#fff8e6" /></div>
        <div className="col-sm-4"><StatCard label="Approved" value={requests.filter(r => r.status === 'Approved').length} icon={<Check size={20} />} color="#0f9e6e" bg="#e6f7f2" /></div>
        <div className="col-sm-4"><StatCard label="Rejected" value={requests.filter(r => r.status === 'Rejected').length} icon={<X size={20} />} color="#e53935" bg="#fdecea" /></div>
      </div>

      {/* Filter tabs */}
      <div className="mb-3 d-flex gap-2">
        {['All', 'Pending', 'Approved', 'Rejected'].map(f => (
          <button key={f} onClick={() => setFilter(f)} className="btn btn-sm"
            style={{ background: filter === f ? '#405189' : '#f3f3f9', color: filter === f ? '#fff' : '#666', fontSize: '12px' }}>
            {f} {f !== 'All' && `(${requests.filter(r => r.status === f).length})`}
          </button>
        ))}
      </div>

      <div className="card border-0 shadow-sm">
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead><tr><th>#</th><th>Request Type</th><th>Requester</th><th>Dept.</th><th>Details</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {filtered.map((r, i) => {
                const [bg, color] = STATUS_COLORS[r.status] || ['#f3f3f9', '#666']
                return (
                  <tr key={r.id}>
                    <td>{i + 1}</td>
                    <td className="fw-semibold">{r.type}</td>
                    <td>{r.requester}</td>
                    <td>{r.department}</td>
                    <td style={{ maxWidth: '180px', fontSize: '12px', color: '#666' }}>{r.details}</td>
                    <td>{r.date}</td>
                    <td><span className="status-badge" style={{ background: bg, color }}>{r.status}</span></td>
                    <td>
                      {r.status === 'Pending' && (
                        <div className="d-flex gap-1">
                          <button className="btn btn-sm px-2 py-1" style={{ background: '#e6f7f2', color: '#0f9e6e', fontSize: '11px' }}
                            onClick={() => handleAction(r.id, 'Approved')}>
                            <Check size={12} /> Approve
                          </button>
                          <button className="btn btn-sm px-2 py-1" style={{ background: '#fdecea', color: '#e53935', fontSize: '11px' }}
                            onClick={() => handleAction(r.id, 'Rejected')}>
                            <X size={12} /> Reject
                          </button>
                        </div>
                      )}
                      {r.status !== 'Pending' && <span style={{ fontSize: '12px', color: '#aaa' }}>—</span>}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
