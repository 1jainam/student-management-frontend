import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { Plus, DollarSign, TrendingUp, AlertCircle } from 'react-feather'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import api from '../api'
import PageHeader from '../components/PageHeader'
import StatCard from '../components/StatCard'

const MOCK_TX = [
  { id: 1, student: 'Riya Shah', type: 'Fee Payment', amount: 45000, date: '2024-06-10', status: 'Paid', method: 'Online' },
  { id: 2, student: 'Arjun Patel', type: 'Fee Payment', amount: 60000, date: '2024-06-09', status: 'Pending', method: 'Cheque' },
  { id: 3, student: 'Priya Mehta', type: 'Scholarship', amount: -15000, date: '2024-06-08', status: 'Applied', method: 'System' },
  { id: 4, student: 'Rahul Desai', type: 'Fee Payment', amount: 45000, date: '2024-06-07', status: 'Overdue', method: 'Cash' },
  { id: 5, student: 'Sneha Joshi', type: 'Refund', amount: -5000, date: '2024-06-06', status: 'Processed', method: 'Online' },
]

const CHART_DATA = [
  { month: 'Jan', collected: 820000, pending: 120000 },
  { month: 'Feb', collected: 940000, pending: 80000 },
  { month: 'Mar', collected: 1050000, pending: 95000 },
  { month: 'Apr', collected: 980000, pending: 110000 },
  { month: 'May', collected: 1120000, pending: 75000 },
  { month: 'Jun', collected: 1050000, pending: 130000 },
]

const STATUS_COLORS = { Paid: ['#e6f7f2', '#0f9e6e'], Pending: ['#fff8e6', '#f7b731'], Overdue: ['#fdecea', '#e53935'], Applied: ['#eef0fb', '#405189'], Processed: ['#e6f7f2', '#0f9e6e'] }

export default function Finance() {
  const [transactions, setTransactions] = useState([])
  const [tab, setTab] = useState('transactions')
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({ student: '', type: 'Fee Payment', amount: '', method: 'Online' })

  useEffect(() => {
    api.get('/finance/transactions').then(r => setTransactions(r.data.data || r.data))
      .catch(() => setTransactions(MOCK_TX))
  }, [])

  const handleAdd = async e => {
    e.preventDefault()
    try {
      const res = await api.post('/finance/transactions', form)
      setTransactions([res.data, ...transactions])
    } catch {
      setTransactions([{ id: Date.now(), ...form, date: new Date().toISOString().slice(0, 10), status: 'Pending' }, ...transactions])
    }
    toast.success('Transaction recorded!')
    setShowModal(false)
    setForm({ student: '', type: 'Fee Payment', amount: '', method: 'Online' })
  }

  const totalCollected = transactions.filter(t => t.status === 'Paid').reduce((s, t) => s + t.amount, 0)
  const totalPending = transactions.filter(t => t.status === 'Pending').reduce((s, t) => s + t.amount, 0)
  const totalOverdue = transactions.filter(t => t.status === 'Overdue').reduce((s, t) => s + t.amount, 0)

  return (
    <div>
      <PageHeader title="Finance" subtitle="Fee collection, transactions and reports">
        <button className="btn btn-sm text-white d-flex align-items-center gap-1"
          style={{ background: '#405189' }} onClick={() => setShowModal(true)}>
          <Plus size={14} /> Record Transaction
        </button>
      </PageHeader>

      <div className="row g-3 mb-4">
        <div className="col-sm-4"><StatCard label="Total Collected" value={`₹${(totalCollected / 1000).toFixed(0)}K`} icon={<DollarSign size={20} />} color="#0f9e6e" bg="#e6f7f2" delta={8} /></div>
        <div className="col-sm-4"><StatCard label="Pending" value={`₹${(totalPending / 1000).toFixed(0)}K`} icon={<TrendingUp size={20} />} color="#f7b731" bg="#fff8e6" /></div>
        <div className="col-sm-4"><StatCard label="Overdue" value={`₹${(totalOverdue / 1000).toFixed(0)}K`} icon={<AlertCircle size={20} />} color="#e53935" bg="#fdecea" /></div>
      </div>

      {/* Chart */}
      <div className="card border-0 shadow-sm mb-3">
        <div className="card-body">
          <h6 className="fw-semibold mb-3">Fee Collection vs Pending</h6>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={CHART_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={v => `${v / 1000}K`} />
              <Tooltip formatter={v => `₹${(v / 1000).toFixed(0)}K`} />
              <Bar dataKey="collected" fill="#0ab39c" name="Collected" radius={[4, 4, 0, 0]} />
              <Bar dataKey="pending" fill="#f7b731" name="Pending" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Tabs */}
      <div className="card border-0 shadow-sm">
        <div className="card-header bg-white border-0 pb-0 d-flex gap-1">
          {['transactions', 'invoices', 'scholarships'].map(t => (
            <button key={t} onClick={() => setTab(t)} className="btn btn-sm"
              style={{ background: tab === t ? '#405189' : 'transparent', color: tab === t ? '#fff' : '#666', borderRadius: '6px 6px 0 0', fontSize: '13px', textTransform: 'capitalize' }}>
              {t}
            </button>
          ))}
        </div>
        <div className="card-body p-0">
          {tab === 'transactions' && (
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead><tr><th>#</th><th>Student</th><th>Type</th><th>Amount</th><th>Date</th><th>Method</th><th>Status</th></tr></thead>
                <tbody>
                  {transactions.map((t, i) => {
                    const [bg, color] = STATUS_COLORS[t.status] || ['#f3f3f9', '#666']
                    return (
                      <tr key={t.id}>
                        <td>{i + 1}</td>
                        <td className="fw-semibold">{t.student}</td>
                        <td>{t.type}</td>
                        <td style={{ color: t.amount < 0 ? '#e53935' : '#0f9e6e', fontWeight: 600 }}>
                          {t.amount < 0 ? '-' : '+'}₹{Math.abs(t.amount).toLocaleString()}
                        </td>
                        <td>{t.date}</td>
                        <td>{t.method}</td>
                        <td><span className="status-badge" style={{ background: bg, color }}>{t.status}</span></td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
          {tab !== 'transactions' && (
            <div className="text-center py-5 text-muted">
              <DollarSign size={48} style={{ opacity: 0.3 }} />
              <p className="mt-3 mb-0">{tab.charAt(0).toUpperCase() + tab.slice(1)} — connect to <code>GET /api/finance/{tab}</code></p>
            </div>
          )}
        </div>
      </div>

      {showModal && (
        <div className="modal show d-block" style={{ background: 'rgba(0,0,0,0.4)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow-lg">
              <div className="modal-header border-0">
                <h6 className="modal-title fw-bold">Record Transaction</h6>
                <button className="btn-close" onClick={() => setShowModal(false)} />
              </div>
              <form onSubmit={handleAdd}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label fw-semibold" style={{ fontSize: '13px' }}>Student Name</label>
                    <input className="form-control form-control-sm" required value={form.student} onChange={e => setForm({ ...form, student: e.target.value })} />
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-semibold" style={{ fontSize: '13px' }}>Transaction Type</label>
                    <select className="form-select form-select-sm" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                      {['Fee Payment', 'Scholarship', 'Refund', 'Fine'].map(o => <option key={o}>{o}</option>)}
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-semibold" style={{ fontSize: '13px' }}>Amount (₹)</label>
                    <input type="number" className="form-control form-control-sm" required value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} />
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-semibold" style={{ fontSize: '13px' }}>Payment Method</label>
                    <select className="form-select form-select-sm" value={form.method} onChange={e => setForm({ ...form, method: e.target.value })}>
                      {['Online', 'Cash', 'Cheque', 'DD'].map(o => <option key={o}>{o}</option>)}
                    </select>
                  </div>
                </div>
                <div className="modal-footer border-0">
                  <button type="button" className="btn btn-sm btn-light" onClick={() => setShowModal(false)}>Cancel</button>
                  <button type="submit" className="btn btn-sm text-white" style={{ background: '#405189' }}>Save</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
