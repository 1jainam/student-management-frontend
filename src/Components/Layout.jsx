import { useState } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import {
  Menu, Home, Users, LogOut, Bell, Search, Moon, ChevronRight,
  BookOpen, Briefcase, Layers, Image, CheckSquare, FolderPlus,
  MessageCircle, DollarSign, HelpCircle, RotateCcw, FileText,
  BarChart2, Settings, MoreHorizontal
} from 'react-feather'
import api from '../api'

const menuItems = [
  { to: '/', end: true, label: 'Dashboard', icon: <Home size={16} /> },
  { to: '/admissions', label: 'Admissions', icon: <Users size={16} /> },
  { to: '/academic-management', label: 'Academic Management', icon: <BookOpen size={16} /> },
  { to: '/eguruskool', label: 'eGuruskool', icon: <Layers size={16} /> },
  { to: '/company', label: 'Company', icon: <Briefcase size={16} /> },
  { to: '/marketing-banners', label: 'Marketing Banners', icon: <Image size={16} /> },
  { to: '/requests-approvals', label: 'Requests & Approvals', icon: <CheckSquare size={16} /> },
  { to: '/projects', label: 'Projects', icon: <FolderPlus size={16} /> },
  { to: '/communication', label: 'Communication', icon: <MessageCircle size={16} /> },
  { to: '/finance', label: 'Finance', icon: <DollarSign size={16} /> },
  { to: '/support', label: 'Support', icon: <HelpCircle size={16} /> },
  { to: '/rpl', label: 'RPL', icon: <RotateCcw size={16} /> },
  { to: '/setup', label: 'Setup', icon: <Settings size={16} /> },
  { to: '/re-evaluation', label: 'ReEvaluation', icon: <RotateCcw size={16} /> },
  { to: '/reports', label: 'Reports', icon: <FileText size={16} /> },
  { to: '/reporting', label: 'Reporting', icon: <BarChart2 size={16} /> },
  { to: '/others', label: 'Others', icon: <MoreHorizontal size={16} /> },
]

export default function Layout() {
  const navigate = useNavigate()
  const [collapsed, setCollapsed] = useState(false)

  const handleLogout = async () => {
    try { await api.post('/logout') } catch {}
    localStorage.removeItem('token')
    toast.success('Logged out!')
    navigate('/login')
  }

  return (
    <div className="d-flex" style={{ minHeight: '100vh', background: '#f3f3f9' }}>

      {/* Sidebar */}
      <div className="d-flex flex-column"
        style={{
          width: collapsed ? '70px' : '250px',
          minHeight: '100vh',
          background: '#405189',
          transition: 'width 0.3s',
          position: 'fixed',
          top: 0, left: 0, bottom: 0,
          zIndex: 100,
          overflowX: 'hidden'
        }}>

        {/* Logo */}
        <div className="d-flex align-items-center justify-content-between px-3 py-3"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', minHeight: '60px' }}>
          {!collapsed && (
            <div className="d-flex align-items-center gap-2">
              <div className="rounded d-flex align-items-center justify-content-center"
                style={{ width: '32px', height: '32px', background: '#fff' }}>
                <span style={{ color: '#405189', fontWeight: 900, fontSize: '14px' }}>S</span>
              </div>
              <span className="text-white fw-bold" style={{ fontSize: '15px' }}>Student MS</span>
            </div>
          )}
          {collapsed && (
            <div className="mx-auto rounded d-flex align-items-center justify-content-center"
              style={{ width: '32px', height: '32px', background: '#fff' }}>
              <span style={{ color: '#405189', fontWeight: 900, fontSize: '14px' }}>S</span>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-grow-1 py-3" style={{ overflowY: 'auto' }}>
          {!collapsed && (
            <p className="px-3 mb-2 text-uppercase"
              style={{ fontSize: '10px', color: 'rgba(255,255,255,0.5)', letterSpacing: '1px' }}>
              Main Menu
            </p>
          )}
          {menuItems.map((item, i) => (
            <NavLink key={i} to={item.to} end={item.end}
              className="d-flex align-items-center gap-2 text-decoration-none px-3 py-2 mx-2 rounded mb-1"
              style={({ isActive }) => ({
                background: isActive ? 'rgba(255,255,255,0.15)' : 'transparent',
                color: isActive ? '#fff' : 'rgba(255,255,255,0.6)',
                fontSize: '13px'
              })}>
              {item.icon}
              {!collapsed && <span>{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-3" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <button onClick={handleLogout}
            className="d-flex align-items-center gap-2 btn w-100 text-start p-2 rounded"
            style={{ color: 'rgba(255,255,255,0.6)', fontSize: '13px', background: 'transparent', border: 'none' }}>
            <LogOut size={16} />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-grow-1 d-flex flex-column"
        style={{ marginLeft: collapsed ? '70px' : '250px', transition: 'margin-left 0.3s' }}>

        {/* Top Navbar */}
        <div className="d-flex align-items-center justify-content-between px-4"
          style={{
            height: '60px', background: '#fff',
            borderBottom: '1px solid #e9ebec',
            position: 'sticky', top: 0, zIndex: 99,
            boxShadow: '0 1px 4px rgba(0,0,0,0.06)'
          }}>
          <div className="d-flex align-items-center gap-3">
            <button className="btn btn-sm p-1" onClick={() => setCollapsed(!collapsed)}
              style={{ color: '#405189', border: 'none', background: 'transparent' }}>
              <Menu size={20} />
            </button>
            <div className="d-flex align-items-center gap-2 rounded px-2 py-1"
              style={{ background: '#f3f3f9', width: '220px' }}>
              <Search size={14} style={{ color: '#aaa' }} />
              <input type="text" placeholder="Search..."
                style={{ border: 'none', background: 'transparent', outline: 'none', fontSize: '13px', width: '100%' }} />
            </div>
          </div>
          <div className="d-flex align-items-center gap-3">
            <button className="btn btn-sm p-1" style={{ border: 'none', background: 'transparent', color: '#666' }}>
              <Moon size={18} />
            </button>
            <button className="btn btn-sm p-1 position-relative" style={{ border: 'none', background: 'transparent', color: '#666' }}>
              <Bell size={18} />
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                style={{ fontSize: '9px' }}>3</span>
            </button>
            <div className="d-flex align-items-center gap-2" style={{ cursor: 'pointer' }}>
              <div className="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold"
                style={{ width: '34px', height: '34px', background: '#405189', fontSize: '13px' }}>
                A
              </div>
              <div className="d-none d-md-block">
                <div className="fw-semibold" style={{ fontSize: '13px', lineHeight: 1.2 }}>Admin</div>
                <div className="text-muted" style={{ fontSize: '11px' }}>Manager</div>
              </div>
              <ChevronRight size={14} style={{ color: '#aaa' }} />
            </div>
          </div>
        </div>

        {/* Page Content */}
        <div className="p-4" style={{ flex: 1 }}>
          <Outlet />
        </div>
      </div>
    </div>
  )
}
