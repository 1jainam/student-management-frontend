import PageHeader from '../Components/PageHeader'

export default function Setup() {
  const sections = [
    { title: 'Academic Year', desc: 'Configure current academic year and semesters', icon: '📅', endpoint: '/api/setup/academic-year' },
    { title: 'Departments', desc: 'Manage department list', icon: '🏢', endpoint: '/api/setup/departments' },
    { title: 'Roles & Permissions', desc: 'User roles and access control', icon: '🔐', endpoint: '/api/setup/roles' },
    { title: 'Fee Structure', desc: 'Course-wise fee configuration', icon: '💰', endpoint: '/api/setup/fee-structure' },
    { title: 'Email Templates', desc: 'Manage notification email templates', icon: '✉️', endpoint: '/api/setup/email-templates' },
    { title: 'System Settings', desc: 'General application settings', icon: '⚙️', endpoint: '/api/setup/settings' },
    { title: 'Exam Configuration', desc: 'Exam types, marks, grading', icon: '📝', endpoint: '/api/setup/exam' },
    { title: 'Holiday Calendar', desc: 'Define institute holidays', icon: '🗓️', endpoint: '/api/setup/holidays' },
  ]
  return (
    <div>
      <PageHeader title="Setup" subtitle="Configure system-wide settings" />
      <div className="row g-3">
        {sections.map((s, i) => (
          <div className="col-md-6 col-xl-3" key={i}>
            <div className="card border-0 shadow-sm hover-card h-100" style={{ cursor: 'pointer' }}>
              <div className="card-body d-flex align-items-center gap-3">
                <div className="rounded d-flex align-items-center justify-content-center flex-shrink-0"
                  style={{ width: '44px', height: '44px', background: '#eef0fb', fontSize: '22px' }}>{s.icon}</div>
                <div>
                  <div className="fw-semibold" style={{ fontSize: '13px' }}>{s.title}</div>
                  <div className="text-muted" style={{ fontSize: '11px' }}>{s.desc}</div>
                  <div style={{ fontSize: '10px', color: '#aaa', marginTop: '2px', fontFamily: 'monospace' }}>{s.endpoint}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="card border-0 shadow-sm mt-4">
        <div className="card-body">
          <h6 className="fw-semibold mb-3">System Info</h6>
          <div className="row g-2">
            {[['Version','v1.0.0'],['Laravel','11.x'],['PHP','8.3'],['Database','MySQL 8.0'],['Cache','Redis'],['Queue','Database']].map(([k,v]) => (
              <div className="col-md-4" key={k}>
                <div className="d-flex justify-content-between p-2 rounded" style={{ background: '#f8f9fa', fontSize: '13px' }}>
                  <span className="text-muted">{k}</span>
                  <span className="fw-semibold">{v}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
