import PageHeader from '../Components/PageHeader'
import StatCard from '../Components/StatCard'
import { RotateCcw } from 'react-feather'

export default function RPL() {
  const cases = [
    { id: 1, student: 'Riya Shah', course: 'B.Tech CSE', credits_applied: 24, credits_approved: 20, status: 'Approved', date: '2024-06-05' },
    { id: 2, student: 'Arjun Patel', course: 'MBA', credits_applied: 12, credits_approved: null, status: 'Under Review', date: '2024-06-08' },
    { id: 3, student: 'Priya Mehta', course: 'BBA', credits_applied: 18, credits_approved: 15, status: 'Approved', date: '2024-06-02' },
    { id: 4, student: 'Rahul Desai', course: 'MCA', credits_applied: 6, credits_approved: null, status: 'Rejected', date: '2024-06-01' },
  ]
  const STATUS_COLORS = { Approved: ['#e6f7f2', '#0f9e6e'], 'Under Review': ['#eef0fb', '#405189'], Rejected: ['#fdecea', '#e53935'] }
  return (
    <div>
      <PageHeader title="RPL" subtitle="Recognition of Prior Learning — credit transfer management" />
      <div className="row g-3 mb-4">
        <div className="col-sm-4"><StatCard label="Total Cases" value={cases.length} icon={<RotateCcw size={20} />} /></div>
        <div className="col-sm-4"><StatCard label="Approved" value={cases.filter(c => c.status === 'Approved').length} icon={<RotateCcw size={20} />} color="#0f9e6e" bg="#e6f7f2" /></div>
        <div className="col-sm-4"><StatCard label="Under Review" value={cases.filter(c => c.status === 'Under Review').length} icon={<RotateCcw size={20} />} color="#f7b731" bg="#fff8e6" /></div>
      </div>
      <div className="card border-0 shadow-sm">
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead><tr><th>#</th><th>Student</th><th>Course</th><th>Credits Applied</th><th>Credits Approved</th><th>Date</th><th>Status</th></tr></thead>
            <tbody>
              {cases.map((c, i) => {
                const [bg, color] = STATUS_COLORS[c.status] || ['#f3f3f9', '#666']
                return (
                  <tr key={c.id}>
                    <td>{i + 1}</td>
                    <td className="fw-semibold">{c.student}</td>
                    <td>{c.course}</td>
                    <td>{c.credits_applied}</td>
                    <td>{c.credits_approved ?? '—'}</td>
                    <td>{c.date}</td>
                    <td><span className="status-badge" style={{ background: bg, color }}>{c.status}</span></td>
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
