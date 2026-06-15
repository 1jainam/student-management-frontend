export default function StatCard({ label, value, icon, color = '#405189', bg = '#eef0fb', delta }) {
  return (
    <div className="card border-0 shadow-sm hover-card h-100">
      <div className="card-body d-flex align-items-center gap-3 p-3">
        <div className="rounded d-flex align-items-center justify-content-center flex-shrink-0"
          style={{ width: '48px', height: '48px', background: bg, color }}>
          {icon}
        </div>
        <div>
          <div className="text-muted" style={{ fontSize: '12px' }}>{label}</div>
          <div className="fw-bold" style={{ fontSize: '22px', lineHeight: 1.2, color: '#212529' }}>{value}</div>
          {delta && <div style={{ fontSize: '11px', color: delta >= 0 ? '#0f9e6e' : '#e53935' }}>
            {delta >= 0 ? '▲' : '▼'} {Math.abs(delta)}% vs last month
          </div>}
        </div>
      </div>
    </div>
  )
}
