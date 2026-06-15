import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { Plus, FolderPlus } from 'react-feather'
import api from '../api'
import PageHeader from '../components/PageHeader'

const MOCK = [
  { id: 1, title: 'Student Portal Redesign', department: 'IT', lead: 'Dr. Mehta', deadline: '2024-07-30', progress: 65, status: 'Active', members: 5 },
  { id: 2, title: 'Library Digitization', department: 'Library', lead: 'Mrs. Shah', deadline: '2024-08-15', progress: 40, status: 'Active', members: 3 },
  { id: 3, title: 'Smart Classroom Setup', department: 'Infrastructure', lead: 'Mr. Patel', deadline: '2024-06-30', progress: 90, status: 'Near Completion', members: 8 },
  { id: 4, title: 'Alumni Network Platform', department: 'Admin', lead: 'Dr. Joshi', deadline: '2024-09-01', progress: 20, status: 'Planning', members: 4 },
]

const STATUS_COLORS = { Active: ['#e6f7f2', '#0f9e6e'], 'Near Completion': ['#eef0fb', '#405189'], Planning: ['#fff8e6', '#f7b731'], Completed: ['#f3f3f9', '#666'] }

export default function Projects() {
  const [projects, setProjects] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({ title: '', department: '', lead: '', deadline: '' })

  useEffect(() => {
    api.get('/projects').then(r => setProjects(r.data.data || r.data))
      .catch(() => setProjects(MOCK))
  }, [])

  const handleAdd = async e => {
    e.preventDefault()
    try {
      const res = await api.post('/projects', form)
      setProjects([res.data, ...projects])
    } catch {
      setProjects([{ id: Date.now(), ...form, progress: 0, status: 'Planning', members: 1 }, ...projects])
    }
    toast.success('Project created!')
    setShowModal(false)
    setForm({ title: '', department: '', lead: '', deadline: '' })
  }

  return (
    <div>
      <PageHeader title="Projects" subtitle="Track institutional projects and progress">
        <button className="btn btn-sm text-white d-flex align-items-center gap-1"
          style={{ background: '#405189' }} onClick={() => setShowModal(true)}>
          <Plus size={14} /> New Project
        </button>
      </PageHeader>

      <div className="row g-3">
        {projects.map(p => {
          const [bg, color] = STATUS_COLORS[p.status] || ['#f3f3f9', '#666']
          return (
            <div className="col-md-6 col-xl-3" key={p.id}>
              <div className="card border-0 shadow-sm h-100 hover-card">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <div className="rounded d-flex align-items-center justify-content-center"
                      style={{ width: '36px', height: '36px', background: '#eef0fb', color: '#405189' }}>
                      <FolderPlus size={16} />
                    </div>
                    <span className="status-badge" style={{ background: bg, color }}>{p.status}</span>
                  </div>
                  <h6 className="fw-semibold mb-1" style={{ fontSize: '14px' }}>{p.title}</h6>
                  <p className="text-muted mb-2" style={{ fontSize: '12px' }}>{p.department} &middot; {p.members} members</p>
                  <p style={{ fontSize: '12px', color: '#888' }}>Lead: <span className="fw-semibold">{p.lead}</span></p>
                  <div className="d-flex align-items-center gap-2 mt-2">
                    <div className="progress flex-grow-1" style={{ height: '6px' }}>
                      <div className="progress-bar" style={{ width: `${p.progress}%`, background: p.progress > 75 ? '#0f9e6e' : p.progress > 40 ? '#405189' : '#f7b731' }} />
                    </div>
                    <span style={{ fontSize: '11px', fontWeight: 600 }}>{p.progress}%</span>
                  </div>
                  <div className="text-muted mt-2" style={{ fontSize: '11px' }}>Deadline: {p.deadline}</div>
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
                <h6 className="modal-title fw-bold">New Project</h6>
                <button className="btn-close" onClick={() => setShowModal(false)} />
              </div>
              <form onSubmit={handleAdd}>
                <div className="modal-body">
                  {[['title', 'Project Title'], ['department', 'Department'], ['lead', 'Project Lead'], ['deadline', 'Deadline', 'date']].map(([k, l, t]) => (
                    <div className="mb-3" key={k}>
                      <label className="form-label fw-semibold" style={{ fontSize: '13px' }}>{l}</label>
                      <input type={t || 'text'} className="form-control form-control-sm" required
                        value={form[k]} onChange={e => setForm({ ...form, [k]: e.target.value })} />
                    </div>
                  ))}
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
