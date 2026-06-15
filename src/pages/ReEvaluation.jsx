import PageHeader from '../components/PageHeader'
import StatCard from '../components/StatCard'
import { RotateCcw } from 'react-feather'

export default function ReEvaluation() {
  const requests = [
    { id: 1, student: 'Riya Shah', subject: 'Data Structures', exam: 'End Semester', current_marks: 38, status: 'Pending', applied_on: '2024-06-10' },
    { id: 2, student: 'Arjun Patel', subject: 'Financial Management', exam: 'Mid Semester', current_marks: 45, status: 'Under Review', applied_on: '2024-06-09' },
    { id: 3, student: 'Priya Mehta', subject: 'Marketing Management', exam: 'End Semester', current_marks: 52, status: 'Completed', applied_on: '2024-06-08', revised_marks: 58 },
    { id: 4, student: 'Rahul Desai', subject: 'Database Management', exam: 'End Semester', current_marks: 41, status: 'Rejected', applied_on: '2024-06-07' },
  ]
  const STATUS_COLORS = { Pending: ['#fff8e6','#f7b731'], 'Under Review': ['#eef0fb','#405189'], Completed: ['#e6f7f2','#0f9e6e'], Rejected: ['#fdecea','#e53935'] }
  return (
    <div>
      <PageHeader title="Re-Evaluation" subtitle="Manage student exam re-evaluation requests" />
      <div className="row g-3 mb-4">
        <div className="col-sm-3"><StatCard label="Total Requests" value={requests.length} icon={<RotateCcw size={20} />} /></div>
        {['Pending','Under Review','Completed'].map(s => (
          <div className="col-sm-3" key={s}>
            <StatCard label={s} value={requests.filter(r => r.status === s).length} icon={<RotateCcw size={20} />}
              color={STATUS_COLORS[s][1]} bg={STATUS_COLORS[s][0]} />
          </div>
        ))}
      </div>
      <div className="card border-0 shadow-sm">
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead><tr><th>#</th><th>Student</th><th>Subject</th><th>Exam</th><th>Current</th><th>Revised</th><th>Applied On</th><th>Status</th></tr></thead>
            <tbody>
              {requests.map((r, i) => {
                const [bg, color] = STATUS_COLORS[r.status] || ['#f3f3f9','#666']
                return (
                  <tr key={r.id}>
                    <td>{i + 1}</td>
                    <td className="fw-semibold">{r.student}</td>
                    <td>{r.subject}</td>
                    <td>{r.exam}</td>
                    <td>{r.current_marks}</td>
                    <td>{r.revised_marks ? <span style={{ color: '#0f9e6e', fontWeight: 600 }}>{r.revised_marks}</span> : '—'}</td>
                    <td>{r.applied_on}</td>
                    <td><span className="status-badge" style={{ background: bg, color }}>{r.status}</span></td>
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
