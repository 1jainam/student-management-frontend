import PageHeader from '../Components/PageHeader'
import StatCard from '../Components/StatCard'
import { BarChart2 } from 'react-feather'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts'

const TREND_DATA = [
  { month: 'Jan', admissions: 45, graduates: 30, revenue: 820 },
  { month: 'Feb', admissions: 62, graduates: 28, revenue: 940 },
  { month: 'Mar', admissions: 58, graduates: 35, revenue: 1050 },
  { month: 'Apr', admissions: 80, graduates: 40, revenue: 980 },
  { month: 'May', admissions: 74, graduates: 32, revenue: 1120 },
  { month: 'Jun', admissions: 95, graduates: 38, revenue: 1050 },
]

export default function Reporting() {
  return (
    <div>
      <PageHeader title="Reporting" subtitle="Analytics and business intelligence dashboard" />
      <div className="row g-3 mb-4">
        <div className="col-sm-3"><StatCard label="Admission Rate" value="78%" icon={<BarChart2 size={20} />} delta={5} /></div>
        <div className="col-sm-3"><StatCard label="Retention Rate" value="94%" icon={<BarChart2 size={20} />} color="#0ab39c" bg="#e6f7f5" delta={2} /></div>
        <div className="col-sm-3"><StatCard label="Placement Rate" value="88%" icon={<BarChart2 size={20} />} color="#f7b731" bg="#fff8e6" delta={7} /></div>
        <div className="col-sm-3"><StatCard label="Satisfaction Score" value="4.3/5" icon={<BarChart2 size={20} />} color="#0f9e6e" bg="#e6f7f2" delta={3} /></div>
      </div>
      <div className="card border-0 shadow-sm mb-3">
        <div className="card-body">
          <h6 className="fw-semibold mb-3">Admissions vs Graduates Trend</h6>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={TREND_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="admissions" stroke="#405189" strokeWidth={2} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="graduates" stroke="#0ab39c" strokeWidth={2} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="card border-0 shadow-sm">
        <div className="card-body">
          <h6 className="fw-semibold mb-3">Revenue Trend (₹000s)</h6>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={TREND_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip formatter={v => `₹${v}K`} />
              <Bar dataKey="revenue" fill="#405189" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
