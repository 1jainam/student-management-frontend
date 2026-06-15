import PageHeader from '../Components/PageHeader'

export default function Others() {
  const items = [
    { title: 'Hostel Management', desc: 'Room allocations and hostel fee', icon: '🏠', endpoint: '/api/hostel' },
    { title: 'Transport Management', desc: 'Bus routes and vehicle tracking', icon: '🚌', endpoint: '/api/transport' },
    { title: 'Canteen / Mess', desc: 'Meal plans and billing', icon: '🍽️', endpoint: '/api/canteen' },
    { title: 'Sports & Activities', desc: 'Clubs, sports events, results', icon: '⚽', endpoint: '/api/sports' },
    { title: 'Medical / Health', desc: 'Student health records', icon: '🏥', endpoint: '/api/medical' },
    { title: 'Alumni Management', desc: 'Alumni database and events', icon: '🎓', endpoint: '/api/alumni' },
    { title: 'Inventory', desc: 'Equipment and asset tracking', icon: '📦', endpoint: '/api/inventory' },
    { title: 'Grievances', desc: 'Student grievance redressal', icon: '📣', endpoint: '/api/grievances' },
  ]
  return (
    <div>
      <PageHeader title="Others" subtitle="Miscellaneous institutional management modules" />
      <div className="row g-3">
        {items.map((s, i) => (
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
    </div>
  )
}
