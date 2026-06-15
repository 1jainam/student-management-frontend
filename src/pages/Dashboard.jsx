import { useState } from 'react'
import { UserCheck, DollarSign, FileText } from 'react-feather'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer,
  AreaChart, Area, CartesianGrid, PieChart, Pie, Cell
} from 'recharts'
import {
  pendingEmailVerification, pendingProfileApprovals, pendingProfileSubmission,
  salesStats, examChartData, ticketsStats, evaluationStats, evaluationPieData,
  learningDeliveryStats, examPapersOverview, accountsStats, monthlySalesGrowth,
  monthlySalesTable, referralSummary
} from './dashboardData'

const dashboardTypes = ['Sales Dashboard', 'Service Dashboard', 'Accounts Dashboard']
const PAGE_SIZE = 6

const salesStatIcons = [
  { icon: <UserCheck size={20} color="#0ab39c" />, bg: '#e0f5f2' },
  { icon: <DollarSign size={20} color="#299cdb" />, bg: '#e3f2fd' },
  { icon: <DollarSign size={20} color="#f7b84b" />, bg: '#fef5e4' },
  { icon: <FileText size={20} color="#878a99" />, bg: '#f3f6f9' },
]

/* ---------- Reusable paginated table for Sales dashboard ---------- */
function PendingTable({ title, rows, columns }) {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)

  const filtered = rows.filter(r =>
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.email.toLowerCase().includes(search.toLowerCase())
  )
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  return (
    <div className="card border-0 shadow-sm h-100">
      <div className="card-body">
        <div className="d-flex align-items-center justify-content-between mb-3 flex-wrap gap-2">
          <h6 className="fw-bold mb-0" style={{ fontSize: '14px' }}>{title}</h6>
          <div className="d-flex align-items-center gap-2 rounded px-2 py-1"
            style={{ background: '#f3f6f9', border: '1px solid #e9ebec', width: '170px' }}>
            <input type="text" placeholder="Search candidate..."
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1) }}
              style={{ border: 'none', background: 'transparent', outline: 'none', fontSize: '12px', width: '100%' }} />
          </div>
        </div>

        <div className="table-responsive" style={{ maxHeight: '320px', overflowY: 'auto' }}>
          <table className="table table-sm align-middle mb-0">
            <thead style={{ background: '#f3f6f9' }}>
              <tr>
                <th className="small text-muted fw-semibold">Candidate</th>
                <th className="small text-muted fw-semibold">Email</th>
                {columns.includes('mobile') && <th className="small text-muted fw-semibold">Mobile</th>}
              </tr>
            </thead>
            <tbody>
              {paginated.map((row, i) => (
                <tr key={i} style={{ borderBottom: '1px solid #f0f0f0' }}>
                  <td>
                    <div className="fw-semibold" style={{ fontSize: '13px', color: '#405189' }}>{row.name}</div>
                    <div className="text-muted" style={{ fontSize: '11px' }}>ID: {row.id}</div>
                  </td>
                  <td className="text-muted" style={{ fontSize: '12px' }}>{row.email}</td>
                  {columns.includes('mobile') && (
                    <td className="text-muted" style={{ fontSize: '12px' }}>{row.mobile}</td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="d-flex justify-content-between align-items-center pt-2 mt-2"
          style={{ borderTop: '1px solid #f0f0f0' }}>
          <p className="text-muted mb-0" style={{ fontSize: '11px' }}>
            Showing {Math.min((page - 1) * PAGE_SIZE + 1, filtered.length)} to {Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length} Results
          </p>
          <div className="d-flex gap-1">
            <button className="btn btn-sm" disabled={page === 1}
              onClick={() => setPage(p => p - 1)}
              style={{ background: '#f3f6f9', color: '#405189', border: '1px solid #e9ebec', fontSize: '11px' }}>
              ‹
            </button>
            <span className="d-flex align-items-center px-2 text-muted" style={{ fontSize: '11px' }}>
              Page {page} of {totalPages}
            </span>
            <button className="btn btn-sm" disabled={page === totalPages}
              onClick={() => setPage(p => p + 1)}
              style={{ background: '#f3f6f9', color: '#405189', border: '1px solid #e9ebec', fontSize: '11px' }}>
              ›
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------- Small stat box used in Service/Accounts dashboards ---------- */
function StatBox({ title, value, bg, subtitle }) {
  return (
    <div className="rounded-3 p-3 h-100" style={{ background: bg || '#f3f6f9' }}>
      <p className="text-muted mb-1 text-uppercase fw-semibold" style={{ fontSize: '10px', letterSpacing: '0.5px' }}>{title}</p>
      <h4 className="fw-bold mb-0">{value}</h4>
      {subtitle && <p className="text-muted mb-0" style={{ fontSize: '11px' }}>{subtitle}</p>}
    </div>
  )
}

/* ---------- Sales Dashboard ---------- */
function SalesDashboard() {
  return (
    <>
      <div className="row g-3 mb-4">
        {salesStats.map((card, i) => (
          <div className="col-xl-3 col-md-6" key={i}>
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body">
                <div className="d-flex align-items-center justify-content-between">
                  <div>
                    <p className="text-muted mb-1 text-uppercase fw-semibold" style={{ fontSize: '11px', letterSpacing: '0.5px' }}>{card.title}</p>
                    <h3 className="fw-bold mb-0">{card.value}</h3>
                  </div>
                  <div className="rounded-3 d-flex align-items-center justify-content-center"
                    style={{ width: '50px', height: '50px', background: salesStatIcons[i].bg }}>
                    {salesStatIcons[i].icon}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-3">
        <div className="col-lg-4">
          <PendingTable title="Candidates Pending Email Verification" rows={pendingEmailVerification} columns={['mobile']} />
        </div>
        <div className="col-lg-4">
          <PendingTable title="Pending Profile Approvals" rows={pendingProfileApprovals} columns={[]} />
        </div>
        <div className="col-lg-4">
          <PendingTable title="Candidates Pending Profile Submission" rows={pendingProfileSubmission} columns={['mobile']} />
        </div>
      </div>
    </>
  )
}

/* ---------- Service Dashboard ---------- */
function ServiceDashboard() {
  return (
    <>
      <div className="row g-3 mb-4">
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <h6 className="fw-bold mb-3" style={{ fontSize: '14px' }}>Exam Request and Submissions (Month-wise)</h6>
              <div className="table-responsive mb-3">
                <table className="table table-sm align-middle mb-0">
                  <thead style={{ background: '#f3f6f9' }}>
                    <tr>
                      <th className="small text-muted fw-semibold">Month</th>
                      <th className="small text-muted fw-semibold">Uploads</th>
                      <th className="small text-muted fw-semibold">Requests</th>
                      <th className="small text-muted fw-semibold">Answer Sheet Uploads</th>
                      <th className="small text-muted fw-semibold">Pending Answer Uploads</th>
                    </tr>
                  </thead>
                  <tbody>
                    {examChartData.map((row, i) => (
                      <tr key={i}>
                        <td className="fw-semibold" style={{ fontSize: '13px' }}>{row.name}</td>
                        <td style={{ fontSize: '13px' }}>{row.Uploads}</td>
                        <td style={{ fontSize: '13px' }}>{row.Requests}</td>
                        <td style={{ fontSize: '13px' }}>{row.Answers}</td>
                        <td style={{ fontSize: '13px' }}>{row.Pending}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={examChartData}>
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="Requests" fill="#405189" />
                  <Bar dataKey="Uploads" fill="#0ab39c" />
                  <Bar dataKey="Answers" fill="#f7b84b" />
                  <Bar dataKey="Pending" fill="#f06548" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <h6 className="fw-bold mb-3" style={{ fontSize: '14px' }}>Tickets</h6>
              <div className="d-flex flex-column gap-2">
                {ticketsStats.map((s, i) => (
                  <StatBox key={i} title={s.title} value={s.value} bg={s.bg} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-12">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h6 className="fw-bold mb-0" style={{ fontSize: '14px' }}>Evaluation Performance</h6>
                <select className="form-select form-select-sm" style={{ width: '160px', fontSize: '12px' }}>
                  <option>All Faculties</option>
                </select>
              </div>
              <div className="row align-items-center">
                <div className="col-lg-4 d-flex flex-column gap-2">
                  <StatBox title="TOTAL EVALUATION" value={evaluationStats.totalEvaluation} bg="#e3f2fd" />
                  <StatBox title="TOTAL COMPLETED ANSWER SHEETS" value={evaluationStats.totalCompleted} bg="#e0f5f2" />
                  <StatBox title="TOTAL PENDING" value={evaluationStats.totalPending} bg="#fef5e4" />
                </div>
                <div className="col-lg-8">
                  <ResponsiveContainer width="100%" height={260}>
                    <PieChart>
                      <Pie data={evaluationPieData} dataKey="value" nameKey="name"
                        innerRadius={70} outerRadius={100} paddingAngle={2}>
                        {evaluationPieData.map((entry, i) => (
                          <Cell key={i} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-3">
        <div className="col-lg-6">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h6 className="fw-bold mb-0" style={{ fontSize: '14px' }}>Learning Delivery</h6>
                <select className="form-select form-select-sm" style={{ width: '220px', fontSize: '12px' }}>
                  <option>Pre Graduate Programme in Health And Safety</option>
                </select>
              </div>
              <div className="row g-2">
                {learningDeliveryStats.map((s, i) => (
                  <div className="col-6" key={i}>
                    <StatBox title={s.title} value={s.value} bg={i % 2 === 0 ? '#f3f6f9' : '#e3f2fd'} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-6">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <h6 className="fw-bold mb-3" style={{ fontSize: '14px' }}>Exam Papers Overview</h6>
              <div className="row g-2">
                {examPapersOverview.map((s, i) => (
                  <div className="col-6" key={i}>
                    <StatBox title={s.title} value={s.value} bg={i % 2 === 0 ? '#e0f5f2' : '#fef5e4'} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

/* ---------- Accounts Dashboard ---------- */
function AccountsDashboard() {
  const [page, setPage] = useState(1)
  const totalPages = Math.ceil(referralSummary.length / PAGE_SIZE)
  const paginated = referralSummary.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  return (
    <>
      <div className="row g-3 mb-4">
        {accountsStats.map((s, i) => (
          <div className="col-xl-3 col-md-6" key={i}>
            <StatBox title={s.title} value={s.value} subtitle={s.subtitle} bg="#f3f6f9" />
          </div>
        ))}
      </div>

      <div className="row g-3 mb-4">
        <div className="col-lg-6">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <h6 className="fw-bold mb-3" style={{ fontSize: '14px' }}>Monthly Sales Growth</h6>
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={monthlySalesGrowth}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Legend />
                  <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#0ab39c" fill="#0ab39c" fillOpacity={0.3} />
                  <Area type="monotone" dataKey="enrollments" name="Enrollments" stroke="#405189" fill="#405189" fillOpacity={0.2} />
                </AreaChart>
              </ResponsiveContainer>
              <div className="table-responsive mt-3">
                <table className="table table-sm align-middle mb-0">
                  <thead style={{ background: '#f3f6f9' }}>
                    <tr>
                      <th className="small text-muted fw-semibold">Month</th>
                      <th className="small text-muted fw-semibold">Enrollments</th>
                      <th className="small text-muted fw-semibold">Revenue</th>
                      <th className="small text-muted fw-semibold">Installments</th>
                      <th className="small text-muted fw-semibold">Fresh Payments</th>
                      <th className="small text-muted fw-semibold">Upgraded</th>
                    </tr>
                  </thead>
                  <tbody>
                    {monthlySalesTable.map((row, i) => (
                      <tr key={i} style={{ fontSize: '12px' }}>
                        <td>{row.month}</td>
                        <td>{row.enrollments}</td>
                        <td>{row.revenue}</td>
                        <td>{row.installments}</td>
                        <td>{row.freshPayments}</td>
                        <td>{row.upgraded}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body d-flex flex-column align-items-center justify-content-center" style={{ minHeight: '300px' }}>
              <h6 className="fw-bold mb-3 align-self-start" style={{ fontSize: '14px' }}>State-wise Enrollments</h6>
              <p className="text-muted">No State Wise claim available</p>
              <p className="text-muted" style={{ fontSize: '11px' }}>
                (India map visualization placeholder — add a geo library like react-simple-maps if needed)
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-3">
        <div className="col-12">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h6 className="fw-bold mb-3" style={{ fontSize: '14px' }}>Referral Summary</h6>
              <div className="table-responsive">
                <table className="table table-sm align-middle mb-0">
                  <thead style={{ background: '#f3f6f9' }}>
                    <tr>
                      <th className="small text-muted fw-semibold">Referral ID</th>
                      <th className="small text-muted fw-semibold">Name</th>
                      <th className="small text-muted fw-semibold">Email</th>
                      <th className="small text-muted fw-semibold">Mobile</th>
                      <th className="small text-muted fw-semibold">Company</th>
                      <th className="small text-muted fw-semibold">Designation</th>
                      <th className="small text-muted fw-semibold">Location</th>
                      <th className="small text-muted fw-semibold">Referred On</th>
                      <th className="small text-muted fw-semibold">Referrer</th>
                      <th className="small text-muted fw-semibold">Claimed By</th>
                      <th className="small text-muted fw-semibold">Status</th>
                      <th className="small text-muted fw-semibold">Credit</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginated.map((row, i) => (
                      <tr key={i} style={{ fontSize: '12px' }}>
                        <td>{row.referralId}</td>
                        <td className="fw-semibold" style={{ color: '#405189' }}>{row.name}</td>
                        <td>{row.email}</td>
                        <td>{row.mobile}</td>
                        <td>{row.company}</td>
                        <td>{row.designation}</td>
                        <td>{row.location}</td>
                        <td className="text-muted">{row.referredOn}</td>
                        <td className="fw-semibold" style={{ color: '#405189' }}>{row.referrer}</td>
                        <td>{row.claimedBy}</td>
                        <td>
                          <span className={`badge rounded-pill px-2 py-1 ${row.status === 'Approved' ? 'bg-success' : row.status === 'Rejected' ? 'bg-danger' : 'bg-warning text-dark'}`}
                            style={{ fontSize: '10px' }}>
                            {row.status}
                          </span>
                        </td>
                        <td>{row.credit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="d-flex justify-content-between align-items-center pt-2 mt-2" style={{ borderTop: '1px solid #f0f0f0' }}>
                <p className="text-muted mb-0" style={{ fontSize: '11px' }}>
                  Showing {Math.min((page - 1) * PAGE_SIZE + 1, referralSummary.length)} to {Math.min(page * PAGE_SIZE, referralSummary.length)} of {referralSummary.length} Results
                </p>
                <div className="d-flex gap-1">
                  <button className="btn btn-sm" disabled={page === 1}
                    onClick={() => setPage(p => p - 1)}
                    style={{ background: '#f3f6f9', color: '#405189', border: '1px solid #e9ebec', fontSize: '11px' }}>
                    ‹
                  </button>
                  <span className="d-flex align-items-center px-2 text-muted" style={{ fontSize: '11px' }}>
                    Page {page} of {totalPages}
                  </span>
                  <button className="btn btn-sm" disabled={page === totalPages}
                    onClick={() => setPage(p => p + 1)}
                    style={{ background: '#f3f6f9', color: '#405189', border: '1px solid #e9ebec', fontSize: '11px' }}>
                    ›
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

/* ---------- Main Dashboard ---------- */
export default function Dashboard() {
  const [activeDashboard, setActiveDashboard] = useState('Sales Dashboard')
  const [date, setDate] = useState('12 Jun, 2026')

  return (
    <div>
      {/* Welcome header + dashboard switcher */}
      <div className="d-flex align-items-center justify-content-between mb-4 flex-wrap gap-3">
        <div>
          <h5 className="fw-bold mb-1">Welcome Support!</h5>
          <p className="text-muted mb-0" style={{ fontSize: '13px' }}>
            Here's what's happening with your IIMT Studies today.
          </p>
        </div>

        <div className="d-flex align-items-center gap-2 flex-wrap">
          <div className="d-flex rounded overflow-hidden" style={{ border: '1px solid #e9ebec' }}>
            {dashboardTypes.map(type => (
              <button key={type}
                onClick={() => setActiveDashboard(type)}
                className="btn btn-sm px-3"
                style={{
                  background: activeDashboard === type ? '#405189' : '#fff',
                  color: activeDashboard === type ? '#fff' : '#495057',
                  border: 'none',
                  fontSize: '12px',
                  fontWeight: 600,
                  borderRadius: 0,
                }}>
                {type}
              </button>
            ))}
          </div>

          <input type="text" value={date} onChange={e => setDate(e.target.value)}
            className="form-control form-control-sm"
            style={{ width: '130px', fontSize: '12px' }} />
        </div>
      </div>

      {activeDashboard === 'Sales Dashboard' && <SalesDashboard />}
      {activeDashboard === 'Service Dashboard' && <ServiceDashboard />}
      {activeDashboard === 'Accounts Dashboard' && <AccountsDashboard />}
    </div>
  )
}
