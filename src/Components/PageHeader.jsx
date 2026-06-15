export default function PageHeader({ title, subtitle, children }) {
  return (
    <div className="d-flex align-items-center justify-content-between mb-4">
      <div>
        <h5 className="fw-bold mb-0" style={{ color: '#212529' }}>{title}</h5>
        {subtitle && <p className="text-muted mb-0 mt-1" style={{ fontSize: '13px' }}>{subtitle}</p>}
      </div>
      <div className="d-flex gap-2">{children}</div>
    </div>
  )
}
