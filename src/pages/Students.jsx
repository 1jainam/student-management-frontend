import { useState, useEffect, useMemo, useCallback } from 'react'
import { toast } from 'react-toastify'
import Select from 'react-select'
import { Search, Plus, Edit2, Trash2, MoreVertical, Filter } from 'react-feather'
import {
  Container, Row, Col, Card, CardBody,
  UncontrolledDropdown, DropdownToggle, DropdownMenu, DropdownItem,
  Modal, ModalHeader, ModalBody, ModalFooter,
  Spinner, Badge
} from 'reactstrap'
import api from '../api'

const statusOptions = [
  { value: 'active', label: 'Active' },
  { value: 'inactive', label: 'Inactive' },
]

const courseOptions = [
  { value: 'B.Sc Computer Science', label: 'B.Sc Computer Science' },
  { value: 'M.Sc Computer Science', label: 'M.Sc Computer Science' },
  { value: 'BBA', label: 'BBA' },
  { value: 'MBA', label: 'MBA' },
  { value: 'B.Tech', label: 'B.Tech' },
  { value: 'M.Tech', label: 'M.Tech' },
  { value: 'BCA', label: 'BCA' },
  { value: 'MCA', label: 'MCA' },
]

export default function Students() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [keyword, setKeyword] = useState('')
  const [modal, setModal] = useState(false)
  const [deleteModal, setDeleteModal] = useState(false)
  const [editingStudent, setEditingStudent] = useState(null)
  const [studentToDelete, setStudentToDelete] = useState(null)
  const [submitLoading, setSubmitLoading] = useState(false)
  const [filterStatus, setFilterStatus] = useState(null)
  const [showFilter, setShowFilter] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const perPage = 10

  const [form, setForm] = useState({
    name: '', email: '', phone: '',
    course: null,
    status: { value: 'active', label: 'Active' },
    enrollment_date: ''
  })

  useEffect(() => { fetchStudents() }, [])

  const fetchStudents = useCallback(async () => {
    setLoading(true)
    try {
      const res = await api.get('/students')
      setStudents(res.data)
    } catch {
      toast.error('Failed to fetch students')
    } finally {
      setLoading(false)
    }
  }, [])

  const openAddModal = () => {
    setEditingStudent(null)
    setForm({ name: '', email: '', phone: '', course: null, status: { value: 'active', label: 'Active' }, enrollment_date: '' })
    setModal(true)
  }

  const openEditModal = useCallback((student) => {
    setEditingStudent(student)
    setForm({
      name: student.name,
      email: student.email,
      phone: student.phone || '',
      course: { value: student.course, label: student.course },
      status: { value: student.status, label: student.status === 'active' ? 'Active' : 'Inactive' },
      enrollment_date: student.enrollment_date,
    })
    setModal(true)
  }, [])

  const openDeleteModal = useCallback((student) => {
    setStudentToDelete(student)
    setDeleteModal(true)
  }, [])

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.course || !form.enrollment_date) {
      toast.error('Please fill all required fields!')
      return
    }
    setSubmitLoading(true)
    try {
      const payload = { ...form, course: form.course.value, status: form.status.value }
      if (editingStudent) {
        await api.put(`/students/${editingStudent.id}`, payload)
        toast.success('Student updated successfully!')
      } else {
        await api.post('/students', payload)
        toast.success('Student added successfully!')
      }
      setModal(false)
      fetchStudents()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong!')
    } finally {
      setSubmitLoading(false)
    }
  }

  const handleDelete = async () => {
    try {
      await api.delete(`/students/${studentToDelete.id}`)
      toast.success('Student deleted!')
      setDeleteModal(false)
      fetchStudents()
    } catch {
      toast.error('Failed to delete student')
    }
  }

  // Filter + Search + Pagination logic
  const filtered = useMemo(() => {
    return students.filter(s => {
      const matchKeyword =
        s.name.toLowerCase().includes(keyword.toLowerCase()) ||
        s.email.toLowerCase().includes(keyword.toLowerCase()) ||
        s.course.toLowerCase().includes(keyword.toLowerCase())
      const matchStatus = filterStatus ? s.status === filterStatus.value : true
      return matchKeyword && matchStatus
    })
  }, [students, keyword, filterStatus])

  const totalPages = Math.ceil(filtered.length / perPage)
  const paginated = filtered.slice((currentPage - 1) * perPage, currentPage * perPage)

  const onApplyFilter = () => { setCurrentPage(1); setShowFilter(false) }
  const onResetFilter = () => { setFilterStatus(null); setKeyword(''); setCurrentPage(1); setShowFilter(false) }

  const customSelectStyles = {
    control: (base) => ({
      ...base, fontSize: '12px', borderColor: '#e9ebec', borderRadius: '6px',
      minHeight: '34px', boxShadow: 'none',
      '&:hover': { borderColor: '#405189' }
    }),
    option: (base, state) => ({
      ...base, fontSize: '12px',
      background: state.isSelected ? '#405189' : state.isFocused ? '#f3f6f9' : '#fff',
      color: state.isSelected ? '#fff' : '#495057',
    }),
    menu: (base) => ({ ...base, fontSize: '12px', borderRadius: '8px', boxShadow: '0 4px 24px rgba(0,0,0,0.1)' }),
  }

  return (
    <Container fluid>
      {/* Breadcrumb */}
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div>
          <h5 className="fw-bold mb-0" style={{ color: '#495057' }}>
            Student List <span className="text-muted fw-normal" style={{ fontSize: '14px' }}>({students.length})</span>
          </h5>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item">
                <a href="/" className="text-decoration-none" style={{ color: '#405189' }}>Home</a>
              </li>
              <li className="breadcrumb-item active">Students</li>
            </ol>
          </nav>
        </div>
        <button className="btn btn-sm fw-semibold px-3 d-flex align-items-center gap-1"
          style={{ background: '#405189', color: '#fff', borderRadius: '6px' }}
          onClick={openAddModal}>
          <Plus size={14} /> Add Student
        </button>
      </div>

      <Row>
        <Col lg={12}>
          <Card className="border-0 shadow-sm">
            <CardBody className="pt-3 pb-0">

              {/* Toolbar */}
              <div className="d-flex justify-content-between align-items-center mb-3 gap-2">
                <div className="d-flex align-items-center gap-2 rounded px-2 py-1"
                  style={{ background: '#f3f6f9', width: '260px', border: '1px solid #e9ebec' }}>
                  <Search size={13} style={{ color: '#aaa' }} />
                  <input type="text" placeholder="Search students..."
                    value={keyword}
                    onChange={e => { setKeyword(e.target.value); setCurrentPage(1) }}
                    style={{ border: 'none', background: 'transparent', outline: 'none', fontSize: '12px', width: '100%' }} />
                </div>
                <button className="btn btn-sm d-flex align-items-center gap-1"
                  style={{ background: '#f3f6f9', color: '#405189', border: '1px solid #e9ebec', fontSize: '12px' }}
                  onClick={() => setShowFilter(!showFilter)}>
                  <Filter size={13} /> Filter
                </button>
              </div>

              {/* Filter Bar */}
              {showFilter && (
                <div className="p-3 mb-3 rounded d-flex align-items-end gap-3"
                  style={{ background: '#f8f9fc', border: '1px solid #e9ebec' }}>
                  <div style={{ width: '200px' }}>
                    <label className="form-label fw-semibold mb-1" style={{ fontSize: '11px' }}>Status</label>
                    <Select options={statusOptions} value={filterStatus}
                      onChange={setFilterStatus} isClearable placeholder="All Status"
                      styles={customSelectStyles} />
                  </div>
                  <button className="btn btn-sm px-3" onClick={onApplyFilter}
                    style={{ background: '#405189', color: '#fff', fontSize: '12px' }}>Apply</button>
                  <button className="btn btn-sm px-3" onClick={onResetFilter}
                    style={{ background: '#f3f6f9', color: '#495057', border: '1px solid #e9ebec', fontSize: '12px' }}>Reset</button>
                </div>
              )}

              {/* Table */}
              {loading ? (
                <div className="text-center py-5">
                  <Spinner size="sm" style={{ color: '#405189' }} />
                  <p className="text-muted mt-2" style={{ fontSize: '12px' }}>Loading students...</p>
                </div>
              ) : paginated.length === 0 ? (
                <div className="text-center py-5">
                  <p className="text-muted" style={{ fontSize: '13px' }}>No students found.</p>
                  <button className="btn btn-sm px-4"
                    style={{ background: '#405189', color: '#fff' }} onClick={openAddModal}>
                    Add First Student
                  </button>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table align-middle table-nowrap mb-0">
                    <thead>
                      <tr>
                        <th className="ps-3">#</th>
                        <th>Student</th>
                        <th>Phone</th>
                        <th>Course</th>
                        <th>Enrollment Date</th>
                        <th>Status</th>
                        <th className="text-center">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginated.map((student, index) => (
                        <tr key={student.id}>
                          <td className="ps-3 text-muted" style={{ fontSize: '12px' }}>
                            {(currentPage - 1) * perPage + index + 1}
                          </td>
                          <td>
                            <div className="d-flex align-items-center gap-2">
                              <div className="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold flex-shrink-0"
                                style={{ width: '34px', height: '34px', background: '#405189', fontSize: '13px' }}>
                                {student.name.charAt(0).toUpperCase()}
                              </div>
                              <div>
                                <div className="fw-semibold" style={{ fontSize: '13px' }}>{student.name}</div>
                                <div className="text-muted" style={{ fontSize: '11px' }}>{student.email}</div>
                              </div>
                            </div>
                          </td>
                          <td style={{ fontSize: '12px', color: '#495057' }}>{student.phone || '—'}</td>
                          <td style={{ fontSize: '12px', color: '#495057' }}>{student.course}</td>
                          <td style={{ fontSize: '12px', color: '#878a99' }}>{student.enrollment_date}</td>
                          <td>
                            <span className={`badge rounded-pill px-2 py-1 ${student.status === 'active' ? 'bg-success' : 'bg-danger'}`}
                              style={{ fontSize: '11px' }}>
                              ● {student.status}
                            </span>
                          </td>
                          <td className="text-center">
                            <UncontrolledDropdown>
                              <DropdownToggle tag="button" className="btn btn-soft-primary btn-sm"
                                style={{ width: '30px', height: '28px', padding: 0, borderRadius: '6px' }}>
                                <MoreVertical size={14} />
                              </DropdownToggle>
                              <DropdownMenu end>
                                <DropdownItem onClick={() => openEditModal(student)}
                                  className="d-flex align-items-center gap-2">
                                  <Edit2 size={13} style={{ color: '#405189' }} /> Edit Student
                                </DropdownItem>
                                <div className="dropdown-divider"></div>
                                <DropdownItem onClick={() => openDeleteModal(student)}
                                  className="d-flex align-items-center gap-2 text-danger">
                                  <Trash2 size={13} /> Delete Student
                                </DropdownItem>
                              </DropdownMenu>
                            </UncontrolledDropdown>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Pagination */}
              {!loading && filtered.length > 0 && (
                <div className="d-flex justify-content-between align-items-center py-3 px-1"
                  style={{ borderTop: '1px solid #f0f0f0' }}>
                  <p className="text-muted mb-0" style={{ fontSize: '12px' }}>
                    Showing <b>{Math.min((currentPage - 1) * perPage + 1, filtered.length)}</b> to <b>{Math.min(currentPage * perPage, filtered.length)}</b> of <b>{filtered.length}</b> results
                  </p>
                  <div className="d-flex gap-1">
                    <button className="btn btn-sm" disabled={currentPage === 1}
                      onClick={() => setCurrentPage(p => p - 1)}
                      style={{ background: '#f3f6f9', color: '#405189', border: '1px solid #e9ebec', fontSize: '12px' }}>
                      ← Prev
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => (
                      <button key={i} className="btn btn-sm"
                        onClick={() => setCurrentPage(i + 1)}
                        style={{
                          background: currentPage === i + 1 ? '#405189' : '#f3f6f9',
                          color: currentPage === i + 1 ? '#fff' : '#405189',
                          border: '1px solid #e9ebec', fontSize: '12px', minWidth: '32px'
                        }}>
                        {i + 1}
                      </button>
                    ))}
                    <button className="btn btn-sm" disabled={currentPage === totalPages}
                      onClick={() => setCurrentPage(p => p + 1)}
                      style={{ background: '#f3f6f9', color: '#405189', border: '1px solid #e9ebec', fontSize: '12px' }}>
                      Next →
                    </button>
                  </div>
                </div>
              )}

            </CardBody>
          </Card>
        </Col>
      </Row>

      {/* Add/Edit Modal */}
      <Modal isOpen={modal} toggle={() => setModal(false)} size="lg" centered>
        <ModalHeader toggle={() => setModal(false)}
          style={{ background: '#f8f9fa', borderBottom: '1px solid #e9ebec', padding: '12px 20px' }}>
          <div>
            <h6 className="mb-0 fw-bold" style={{ fontSize: '13px' }}>
              {editingStudent ? '✏️ Edit Student' : '➕ Add New Student'}
            </h6>
            <p className="text-muted mb-0" style={{ fontSize: '11px' }}>
              {editingStudent ? `Editing: ${editingStudent.name}` : 'Fill in the student details below'}
            </p>
          </div>
        </ModalHeader>
        <ModalBody className="p-4">
          <Row className="g-3">
            <Col md={6}>
              <label className="form-label fw-semibold" style={{ fontSize: '12px' }}>
                Full Name <span className="text-danger">*</span>
              </label>
              <input className="form-control form-control-sm" placeholder="Enter full name"
                value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            </Col>
            <Col md={6}>
              <label className="form-label fw-semibold" style={{ fontSize: '12px' }}>
                Email Address <span className="text-danger">*</span>
              </label>
              <input className="form-control form-control-sm" type="email" placeholder="Enter email"
                value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
            </Col>
            <Col md={6}>
              <label className="form-label fw-semibold" style={{ fontSize: '12px' }}>Phone Number</label>
              <input className="form-control form-control-sm" placeholder="Enter phone number"
                value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
            </Col>
            <Col md={6}>
              <label className="form-label fw-semibold" style={{ fontSize: '12px' }}>
                Course <span className="text-danger">*</span>
              </label>
              <Select options={courseOptions} value={form.course}
                onChange={val => setForm({ ...form, course: val })}
                placeholder="Select course..." styles={customSelectStyles} />
            </Col>
            <Col md={6}>
              <label className="form-label fw-semibold" style={{ fontSize: '12px' }}>
                Enrollment Date <span className="text-danger">*</span>
              </label>
              <input className="form-control form-control-sm" type="date"
                value={form.enrollment_date}
                onChange={e => setForm({ ...form, enrollment_date: e.target.value })} />
            </Col>
            <Col md={6}>
              <label className="form-label fw-semibold" style={{ fontSize: '12px' }}>Status</label>
              <Select options={statusOptions} value={form.status}
                onChange={val => setForm({ ...form, status: val })}
                styles={customSelectStyles} />
            </Col>
          </Row>
        </ModalBody>
        <ModalFooter className="py-2" style={{ background: '#f8f9fa', borderTop: '1px solid #e9ebec' }}>
          <button className="btn btn-sm px-4 fw-semibold" onClick={handleSubmit} disabled={submitLoading}
            style={{ background: '#405189', color: '#fff', borderRadius: '6px' }}>
            {submitLoading ? <Spinner size="sm" /> : editingStudent ? 'Update Student' : 'Add Student'}
          </button>
          <button className="btn btn-sm px-4" onClick={() => setModal(false)}
            style={{ background: '#f3f6f9', color: '#495057', border: '1px solid #e9ebec', borderRadius: '6px' }}>
            Cancel
          </button>
        </ModalFooter>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal isOpen={deleteModal} toggle={() => setDeleteModal(false)} centered size="sm">
        <ModalBody className="text-center py-4 px-4">
          <div className="rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3"
            style={{ width: '60px', height: '60px', background: '#fde8e4' }}>
            <Trash2 size={24} color="#f06548" />
          </div>
          <h6 className="fw-bold">Delete Student?</h6>
          <p className="text-muted mb-0" style={{ fontSize: '12px' }}>
            Are you sure you want to delete <b>{studentToDelete?.name}</b>?
            This action cannot be undone.
          </p>
        </ModalBody>
        <ModalFooter className="justify-content-center py-2"
          style={{ borderTop: '1px solid #e9ebec', background: '#f8f9fa' }}>
          <button className="btn btn-sm px-4" onClick={handleDelete}
            style={{ background: '#f06548', color: '#fff', borderRadius: '6px', fontSize: '12px' }}>
            Yes, Delete
          </button>
          <button className="btn btn-sm px-4" onClick={() => setDeleteModal(false)}
            style={{ background: '#f3f6f9', color: '#495057', border: '1px solid #e9ebec', borderRadius: '6px', fontSize: '12px' }}>
            Cancel
          </button>
        </ModalFooter>
      </Modal>

    </Container>
  )
}
