import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import api from '../api'

export default function Login() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await api.post('/login', form)
      localStorage.setItem('token', res.data.token)
      toast.success('Login successful!')
      navigate('/')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed!')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{ background: '#0f0f1a' }}>

      <div className="d-flex shadow-lg overflow-hidden"
        style={{ width: '720px', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.08)' }}>

        {/* Left panel */}
        <div className="d-flex flex-column align-items-center justify-content-center p-4 gap-3"
          style={{ width: '220px', background: '#1a1a2e', flexShrink: 0 }}>

          <div className="d-flex align-items-center justify-content-center"
            style={{ width: '60px', height: '60px', borderRadius: '14px',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
            <i className="bi bi-mortarboard-fill text-white fs-4"></i>
          </div>

          <div className="text-center">
            <p className="text-white fw-semibold mb-1" style={{ fontSize: '15px' }}>Student Portal</p>
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '12px', margin: 0 }}>Management System</p>
          </div>

          <hr style={{ width: '32px', borderColor: 'rgba(255,255,255,0.12)', margin: '0 auto' }} />

          {[
            ['bar-chart-fill', 'Analytics dashboard'],
            ['people-fill', 'Student records'],
            ['calendar3', 'Attendance tracking'],
            ['shield-lock-fill', 'Secure & encrypted'],
          ].map(([icon, label]) => (
            <div key={icon} className="d-flex align-items-center gap-2 w-100"
              style={{ color: 'rgba(255,255,255,0.5)', fontSize: '12px' }}>
              <i className={`bi bi-${icon}`} style={{ color: '#818cf8', fontSize: '14px' }}></i>
              {label}
            </div>
          ))}
        </div>

        {/* Right panel */}
        <div className="flex-fill p-5 d-flex flex-column justify-content-center"
          style={{ background: '#fff' }}>

          <h5 className="fw-semibold mb-1 text-dark">Welcome back</h5>
          <p className="text-muted mb-4" style={{ fontSize: '13px' }}>Sign in to your account to continue</p>

          <form onSubmit={handleSubmit}>

            {/* Email */}
            <div className="mb-3">
              <label className="text-uppercase text-muted fw-semibold d-flex align-items-center gap-1 mb-2"
                style={{ fontSize: '11px', letterSpacing: '0.4px' }}>
                <i className="bi bi-envelope"></i> Email address
              </label>
              <input type="email" className="form-control"
                style={{ borderRadius: '10px', fontSize: '14px', padding: '10px 12px',
                  border: '1px solid #e2e8f0', background: '#f8fafc' }}
                placeholder="you@school.edu"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                required />
            </div>

            {/* Password */}
            <div className="mb-3">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <label className="text-uppercase text-muted fw-semibold d-flex align-items-center gap-1 m-0"
                  style={{ fontSize: '11px', letterSpacing: '0.4px' }}>
                  <i className="bi bi-lock"></i> Password
                </label>
                <a href="#" style={{ fontSize: '12px', color: '#6366f1', textDecoration: 'none' }}>
                  Forgot password?
                </a>
              </div>
              <div className="position-relative">
                <input type={showPassword ? 'text' : 'password'} className="form-control"
                  style={{ borderRadius: '10px', fontSize: '14px', padding: '10px 36px 10px 12px',
                    border: '1px solid #e2e8f0', background: '#f8fafc' }}
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  required />
                <button type="button" className="position-absolute border-0 bg-transparent text-muted"
                  style={{ right: '10px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer' }}
                  onClick={() => setShowPassword(v => !v)}>
                  <i className={`bi bi-${showPassword ? 'eye-slash' : 'eye'}`}></i>
                </button>
              </div>
            </div>

            {/* Remember me */}
            <div className="form-check mb-4">
              <input className="form-check-input" type="checkbox" id="remember"
                style={{ accentColor: '#6366f1' }} />
              <label className="form-check-label text-muted" htmlFor="remember"
                style={{ fontSize: '13px' }}>
                Remember me for 30 days
              </label>
            </div>

            {/* Submit */}
            <button type="submit" className="btn w-100 fw-semibold text-white d-flex align-items-center justify-content-center gap-2"
              style={{ borderRadius: '10px', padding: '11px',
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', border: 'none',
                fontSize: '14px' }}
              disabled={loading}>
              {loading
                ? <><span className="spinner-border spinner-border-sm"></span> Signing in...</>
                : <><i className="bi bi-arrow-right"></i> Sign in to dashboard</>}
            </button>

            <hr className="my-3 text-muted" style={{ fontSize: '12px' }} />

            <button type="button" className="btn w-100 d-flex align-items-center justify-content-center gap-2"
              style={{ borderRadius: '10px', border: '1px solid #e2e8f0', fontSize: '13px',
                color: '#64748b', padding: '9px' }}>
              <i className="bi bi-building" style={{ color: '#6366f1' }}></i>
              Sign in with SSO
            </button>
          </form>

          <p className="text-center mt-4 text-muted" style={{ fontSize: '12px' }}>
            Don't have an account?{' '}
            <a href="#" style={{ color: '#6366f1', textDecoration: 'none' }}>Contact your administrator</a>
          </p>
        </div>
      </div>
    </div>
  )
}
