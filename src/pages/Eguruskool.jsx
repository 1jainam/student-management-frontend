import PageHeader from '../components/PageHeader'
import StatCard from '../components/StatCard'
import { Layers, Video, Users } from 'react-feather'

export default function Eguruskool() {
  const modules = [
    { title: 'Online Classes', desc: 'Live & recorded sessions', icon: '🎥', count: 124 },
    { title: 'Study Material', desc: 'PDFs, slides, notes', icon: '📚', count: 432 },
    { title: 'Assignments', desc: 'Online submission portal', icon: '📝', count: 58 },
    { title: 'Quizzes', desc: 'Practice & assessment tests', icon: '❓', count: 34 },
    { title: 'Discussion Forum', desc: 'Student & faculty Q&A', icon: '💬', count: 210 },
    { title: 'Progress Tracker', desc: 'Student learning analytics', icon: '📊', count: null },
  ]
  return (
    <div>
      <PageHeader title="eGuruskool" subtitle="Online learning management system" />
      <div className="row g-3 mb-4">
        <div className="col-sm-4"><StatCard label="Active Courses" value="48" icon={<Layers size={20} />} /></div>
        <div className="col-sm-4"><StatCard label="Live Sessions Today" value="6" icon={<Video size={20} />} color="#0ab39c" bg="#e6f7f5" /></div>
        <div className="col-sm-4"><StatCard label="Active Learners" value="1,102" icon={<Users size={20} />} color="#f7b731" bg="#fff8e6" /></div>
      </div>
      <div className="row g-3">
        {modules.map((m, i) => (
          <div className="col-md-4" key={i}>
            <div className="card border-0 shadow-sm hover-card h-100">
              <div className="card-body d-flex align-items-center gap-3">
                <div className="rounded d-flex align-items-center justify-content-center flex-shrink-0"
                  style={{ width: '48px', height: '48px', background: '#eef0fb', fontSize: '22px' }}>{m.icon}</div>
                <div>
                  <div className="fw-semibold" style={{ fontSize: '14px' }}>{m.title}</div>
                  <div className="text-muted" style={{ fontSize: '12px' }}>{m.desc}</div>
                  {m.count && <div style={{ fontSize: '11px', color: '#405189', marginTop: '2px' }}>{m.count} items</div>}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
