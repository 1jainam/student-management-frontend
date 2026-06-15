import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { Plus, Book, Users, Calendar } from 'react-feather'
import api from '../api'
import PageHeader from '../Components/PageHeader'
import StatCard from '../Components/StatCard'

const MOCK_COURSES = [
  { id: 1, name: 'B.Tech Computer Science', code: 'BTCS', duration: '4 Years', seats: 60, enrolled: 54, faculty: 'Dr. Mehta' },
  { id: 2, name: 'MBA', code: 'MBA', duration: '2 Years', seats: 40, enrolled: 38, faculty: 'Prof. Sharma' },
  { id: 3, name: 'BBA', code: 'BBA', duration: '3 Years', seats: 50, enrolled: 45, faculty: 'Dr. Patel' },
  { id: 4, name: 'MCA', code: 'MCA', duration: '2 Years', seats: 30, enrolled: 28, faculty: 'Dr. Joshi' },
  { id: 5, name: 'B.Com', code: 'BCOM', duration: '3 Years', seats: 60, enrolled: 55, faculty: 'Prof. Gupta' },
]

export default function AcademicManagement() {
  const [courses, setCourses] = useState([])
  const [tab, setTab] = useState('courses')
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({ name: '', code: '', duration: '', seats: '', faculty: '' })

  useEffect(() => {
    api.get('/academic/courses').then(r => setCourses(r.data.data || r.data))
      .catch(() => setCourses(MOCK_COURSES))
  }, [])

  const handleAdd = async e => {
    e.preventDefault()
    try {
      const res = await api.post('/academic/courses', form)
      setCourses([res.data, ...courses])
    } catch {
      setCourses([{ id: Date.now(), ...form, enrolled: 0 }, ...courses])
    }
    toast.success('Course added!')
    setShowModal(false)
    setForm({ name: '', code: '', duration: '', seats: '', faculty: '' })
  }

  const tabs = ['courses', 'timetable', 'faculty', 'syllabus']

  return (
    <div>
      <PageHeader title="Academic Management" subtitle="Courses, faculty and timetables">
        <button className="btn btn-sm text-white d-flex align-items-center gap-1"
          style={{ background: '#405189' }} onClick={() => setShowModal(true)}>
          <Plus size={14} /> Add Course
        </button>
      </PageHeader>

      <div className="row g-3 mb-4">
        <div className="col-sm-4"><StatCard label="Total Courses" value={courses.length} icon={<Book size={20} />} /></div>
        <div className="col-sm-4"><StatCard label="Total Enrolled" value={courses.reduce((s, c) => s + (c.enrolled || 0), 0)} icon={<Users size={20} />} color="#0ab39c" bg="#e6f7f5" /></div>
        <div className="col-sm-4"><StatCard label="Active Batches" value="12" icon={<Calendar size={20} />} color="#f7b731" bg="#fff8e6" /></div>
      </div>

      {/* Tabs */}
      <div className="card border-0 shadow-sm">
        <div className="card-header bg-white border-0 pb-0">
          <div className="d-flex gap-1">
            {tabs.map(t => (
              <button key={t} onClick={() => setTab(t)}
                className="btn btn-sm"
                style={{
                  background: tab === t ? '#405189' : 'transparent',
                  color: tab === t ? '#fff' : '#666',
                  borderRadius: '6px 6px 0 0',
                  fontSize: '13px', textTransform: 'capitalize'
                }}>
                {t}
              </button>
            ))}
          </div>
        </div>
        <div className="card-body">
          {tab === 'courses' && (
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead><tr><th>#</th><th>Course Name</th><th>Code</th><th>Duration</th><th>Seats</th><th>Enrolled</th><th>Faculty</th><th>Occupancy</th></tr></thead>
                <tbody>
                  {courses.map((c, i) => {
                    const pct = Math.round((c.enrolled / c.seats) * 100)
                    return (
                      <tr key={c.id}>
                        <td>{i + 1}</td>
                        <td className="fw-semibold">{c.name}</td>
                        <td><span className="badge" style={{ background: '#eef0fb', color: '#405189' }}>{c.code}</span></td>
                        <td>{c.duration}</td>
                        <td>{c.seats}</td>
                        <td>{c.enrolled}</td>
                        <td>{c.faculty}</td>
                        <td style={{ minWidth: '120px' }}>
                          <div className="d-flex align-items-center gap-2">
                            <div className="progress flex-grow-1" style={{ height: '6px' }}>
                              <div className="progress-bar" style={{ width: `${pct}%`, background: pct > 90 ? '#e53935' : '#0ab39c' }} />
                            </div>
                            <span style={{ fontSize: '11px' }}>{pct}%</span>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
          {tab === 'timetable' && (
            <div className="text-center py-5 text-muted">
              <Calendar size={48} style={{ opacity: 0.3 }} />
              <p className="mt-3">Timetable management — connect to <code>GET /api/academic/timetable</code></p>
            </div>
          )}
          {tab === 'faculty' && (
            <div className="text-center py-5 text-muted">
              <Users size={48} style={{ opacity: 0.3 }} />
              <p className="mt-3">Faculty management — connect to <code>GET /api/academic/faculty</code></p>
            </div>
          )}
          {tab === 'syllabus' && (
            <div className="text-center py-5 text-muted">
              <Book size={48} style={{ opacity: 0.3 }} />
              <p className="mt-3">Syllabus management — connect to <code>GET /api/academic/syllabus</code></p>
            </div>
          )}
        </div>
      </div>

      {showModal && (
        <div className="modal show d-block" style={{ background: 'rgba(0,0,0,0.4)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow-lg">
              <div className="modal-header border-0">
                <h6 className="modal-title fw-bold">Add Course</h6>
                <button className="btn-close" onClick={() => setShowModal(false)} />
              </div>
              <form onSubmit={handleAdd}>
                <div className="modal-body">
                  {[['name', 'Course Name'], ['code', 'Course Code'], ['duration', 'Duration'], ['seats', 'Total Seats'], ['faculty', 'Head Faculty']].map(([k, l]) => (
                    <div className="mb-3" key={k}>
                      <label className="form-label fw-semibold" style={{ fontSize: '13px' }}>{l}</label>
                      <input className="form-control form-control-sm" required
                        value={form[k]} onChange={e => setForm({ ...form, [k]: e.target.value })} />
                    </div>
                  ))}
                </div>
                <div className="modal-footer border-0">
                  <button type="button" className="btn btn-sm btn-light" onClick={() => setShowModal(false)}>Cancel</button>
                  <button type="submit" className="btn btn-sm text-white" style={{ background: '#405189' }}>Add Course</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
