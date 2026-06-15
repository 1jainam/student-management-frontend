import { useState } from 'react'
import { FileText, Download } from 'react-feather'
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts'
import PageHeader from '../components/PageHeader'

const ENROLLMENT_DATA = [
  { course: 'B.Tech', students: 54 }, { course: 'MBA', students: 38 },
  { course: 'BBA', students: 45 }, { course: 'MCA', students: 28 }, { course: 'B.Com', students: 55 },
]
const PIE_DATA = [
  { name: 'Male', value: 58 }, { name: 'Female', value: 38 }, { name: 'Other', value: 4 }
]
const PIE_COLORS = ['#405189', '#0ab39c', '#f7b731']

const REPORT_TYPES = [
  { label: 'Enrollment Report', desc: 'Course-wise student enrollment data', icon: '📋', endpoint: '/reports/enrollment' },
  { label: 'Fee Collection Report', desc: 'Monthly fee collection summary', icon: '💰', endpoint: '/reports/fees' },
  { label: 'Attendance Report', desc: 'Student-wise attendance summary', icon: '✅', endpoint: '/reports/attendance' },
  { label: 'Exam Results', desc: 'Course-wise exam performance', icon: '📊', endpoint: '/reports/results' },
  { label: 'Faculty Report', desc: 'Faculty performance and load', icon: '👨‍🏫', endpoint: '/reports/faculty' },
  { label: 'Placement Report', desc: 'Student placement statistics', icon: '💼', endpoint: '/reports/placement' },
]

export default function Reports() {
  const [generating, setGenerating] = useState(null)

  const handleGenerate = (r) => {
    setGenerating(r.label)
    setTimeout(() => {
      setGenerating(null)
      alert(`Report "${r.label}" would download from: GET /api${r.endpoint}`)
    }, 1200)
  }

  return (
    <div>
      <PageHeader title="Reports" subtitle="Download and preview management reports" />

      {/* Charts */}
      <div className="row g-3 mb-4">
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <h6 className="fw-semibold mb-3">Enrollment by Course</h6>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={ENROLLMENT_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="course" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="students" fill="#405189" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <h6 className="fw-semibold mb-3">Gender Distribution</h6>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie data={PIE_DATA} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value">
                    {PIE_DATA.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Report cards */}
      <div className="card border-0 shadow-sm">
        <div className="card-body">
          <h6 className="fw-semibold mb-3">Available Reports</h6>
          <div className="row g-3">
            {REPORT_TYPES.map((r, i) => (
              <div className="col-md-4" key={i}>
                <div className="border rounded p-3 d-flex align-items-center justify-content-between hover-card">
                  <div className="d-flex align-items-center gap-3">
                    <div className="rounded d-flex align-items-center justify-content-center"
                      style={{ width: '40px', height: '40px', background: '#eef0fb', fontSize: '20px' }}>
                      {r.icon}
                    </div>
                    <div>
                      <div className="fw-semibold" style={{ fontSize: '13px' }}>{r.label}</div>
                      <div className="text-muted" style={{ fontSize: '11px' }}>{r.desc}</div>
                    </div>
                  </div>
                  <button className="btn btn-sm d-flex align-items-center gap-1"
                    style={{ background: '#eef0fb', color: '#405189', fontSize: '11px' }}
                    onClick={() => handleGenerate(r)} disabled={generating === r.label}>
                    {generating === r.label ? '...' : <><Download size={12} /> Export</>}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
