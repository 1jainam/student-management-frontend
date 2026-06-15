import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import Layout from './components/Layout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Admissions from './pages/Admissions'
import AcademicManagement from './pages/AcademicManagement'
import Eguruskool from './pages/Eguruskool'
import Company from './pages/Company'
import MarketingBanners from './pages/MarketingBanners'
import RequestsApprovals from './pages/RequestsApprovals'
import Projects from './pages/Projects'
import Communication from './pages/Communication'
import Finance from './pages/Finance'
import Support from './pages/Support'
import RPL from './pages/RPL'
import Setup from './pages/Setup'
import ReEvaluation from './pages/ReEvaluation'
import Reports from './pages/Reports'
import Reporting from './pages/Reporting'
import Others from './pages/Others'

function RequireAuth({ children }) {
  const token = localStorage.getItem('token')
  return token ? children : <Navigate to="/login" replace />
}

export default function App() {
  return (
    <BrowserRouter>
      <ToastContainer position="top-right" autoClose={3000} />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<RequireAuth><Layout /></RequireAuth>}>
          <Route index element={<Dashboard />} />
          <Route path="admissions" element={<Admissions />} />
          <Route path="academic-management" element={<AcademicManagement />} />
          <Route path="eguruskool" element={<Eguruskool />} />
          <Route path="company" element={<Company />} />
          <Route path="marketing-banners" element={<MarketingBanners />} />
          <Route path="requests-approvals" element={<RequestsApprovals />} />
          <Route path="projects" element={<Projects />} />
          <Route path="communication" element={<Communication />} />
          <Route path="finance" element={<Finance />} />
          <Route path="support" element={<Support />} />
          <Route path="rpl" element={<RPL />} />
          <Route path="setup" element={<Setup />} />
          <Route path="re-evaluation" element={<ReEvaluation />} />
          <Route path="reports" element={<Reports />} />
          <Route path="reporting" element={<Reporting />} />
          <Route path="others" element={<Others />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
