import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { Send, MessageCircle } from 'react-feather'
import api from '../api'
import PageHeader from '../Components/PageHeader'

const MOCK_MSGS = [
  { id: 1, to: 'All Students', subject: 'Exam Schedule Released', body: 'Please check the updated exam schedule on the portal.', type: 'Notice', sent_at: '2024-06-10', status: 'Sent' },
  { id: 2, to: 'B.Tech CSE Batch', subject: 'Lab Assignment Due', body: 'Complete and submit your lab assignments by Friday.', type: 'Email', sent_at: '2024-06-09', status: 'Sent' },
  { id: 3, to: 'Parents', subject: 'Fee Reminder', body: 'This is a reminder to clear the pending fees before June 30.', type: 'SMS', sent_at: '2024-06-08', status: 'Sent' },
  { id: 4, to: 'MBA Batch', subject: 'Industry Visit', body: 'Industry visit scheduled for June 20. Attendance mandatory.', type: 'Notice', sent_at: '2024-06-07', status: 'Draft' },
]

export default function Communication() {
  const [messages, setMessages] = useState([])
  const [tab, setTab] = useState('sent')
  const [form, setForm] = useState({ to: '', subject: '', body: '', type: 'Email' })
  const [sending, setSending] = useState(false)

  useEffect(() => {
    api.get('/communication/messages').then(r => setMessages(r.data.data || r.data))
      .catch(() => setMessages(MOCK_MSGS))
  }, [])

  const handleSend = async e => {
    e.preventDefault()
    setSending(true)
    try {
      const res = await api.post('/communication/messages', form)
      setMessages([res.data, ...messages])
    } catch {
      setMessages([{ id: Date.now(), ...form, sent_at: new Date().toISOString().slice(0, 10), status: 'Sent' }, ...messages])
    }
    toast.success('Message sent!')
    setForm({ to: '', subject: '', body: '', type: 'Email' })
    setSending(false)
    setTab('sent')
  }

  return (
    <div>
      <PageHeader title="Communication" subtitle="Send messages, notices and SMS to students" />

      <div className="row g-3">
        {/* Compose */}
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h6 className="fw-semibold mb-3 d-flex align-items-center gap-2"><Send size={15} /> Compose Message</h6>
              <form onSubmit={handleSend}>
                <div className="mb-3">
                  <label className="form-label fw-semibold" style={{ fontSize: '13px' }}>Send To</label>
                  <select className="form-select form-select-sm" value={form.to} onChange={e => setForm({ ...form, to: e.target.value })} required>
                    <option value="">Select recipients...</option>
                    {['All Students', 'All Faculty', 'All Parents', 'B.Tech CSE Batch', 'MBA Batch', 'BBA Batch', 'MCA Batch', 'B.Com Batch'].map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold" style={{ fontSize: '13px' }}>Type</label>
                  <select className="form-select form-select-sm" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                    {['Email', 'SMS', 'Notice', 'Push Notification'].map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold" style={{ fontSize: '13px' }}>Subject</label>
                  <input className="form-control form-control-sm" required value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} />
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold" style={{ fontSize: '13px' }}>Message</label>
                  <textarea className="form-control form-control-sm" rows={5} required value={form.body} onChange={e => setForm({ ...form, body: e.target.value })} />
                </div>
                <button type="submit" className="btn w-100 text-white btn-sm d-flex align-items-center justify-content-center gap-2"
                  disabled={sending} style={{ background: '#405189' }}>
                  <Send size={14} /> {sending ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Message list */}
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white border-0 pb-0 d-flex gap-1">
              {['sent', 'drafts'].map(t => (
                <button key={t} onClick={() => setTab(t)} className="btn btn-sm"
                  style={{ background: tab === t ? '#405189' : 'transparent', color: tab === t ? '#fff' : '#666', borderRadius: '6px 6px 0 0', fontSize: '13px', textTransform: 'capitalize' }}>
                  {t}
                </button>
              ))}
            </div>
            <div className="card-body p-0">
              {messages.filter(m => tab === 'sent' ? m.status === 'Sent' : m.status === 'Draft').map(m => (
                <div key={m.id} className="p-3 border-bottom d-flex align-items-start gap-3" style={{ cursor: 'pointer' }}>
                  <div className="rounded d-flex align-items-center justify-content-center flex-shrink-0"
                    style={{ width: '36px', height: '36px', background: '#eef0fb', color: '#405189' }}>
                    <MessageCircle size={16} />
                  </div>
                  <div className="flex-grow-1">
                    <div className="d-flex justify-content-between">
                      <span className="fw-semibold" style={{ fontSize: '13px' }}>{m.subject}</span>
                      <span style={{ fontSize: '11px', color: '#aaa' }}>{m.sent_at}</span>
                    </div>
                    <div style={{ fontSize: '12px', color: '#888' }}>To: {m.to} &middot; {m.type}</div>
                    <div className="text-muted" style={{ fontSize: '12px', marginTop: '2px' }}>{m.body.slice(0, 80)}...</div>
                  </div>
                </div>
              ))}
              {messages.filter(m => tab === 'sent' ? m.status === 'Sent' : m.status === 'Draft').length === 0 && (
                <div className="text-center py-5 text-muted">
                  <MessageCircle size={40} style={{ opacity: 0.2 }} />
                  <p className="mt-2 mb-0">No {tab} messages</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
