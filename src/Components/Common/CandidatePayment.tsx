import Select from "react-select";
import { Button, Card, CardBody, Col, Row, Spinner, Label, Input } from "reactstrap";
import React, { useState,useMemo } from "react";

const GATEWAY_OPTIONS = ["CcAvenue", "HDFC", "RazorPay", "Payu"];
const PAYMENT_MODES = ["Cash", "Deposit", "Online", "NEFT", "Cheque_DD"];

const PAYMENT_MODE_META: Record<string, { icon: string; label: string }> = {
    Cash:      { icon: "ri-money-rupee-circle-line", label: "Cash" },
    Deposit:   { icon: "ri-bank-line",               label: "Deposit" },
    Online:    { icon: "ri-wifi-line",                label: "Online" },
    NEFT:      { icon: "ri-exchange-funds-line",      label: "NEFT" },
    Cheque_DD: { icon: "ri-draft-line",               label: "Cheque_DD" },
};



const SaleMonthPicker = ({ value, onChange }: { value: string; onChange: (v: string) => void }) => {
    const months     = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    const fullMonths = ["January","February","March","April","May","June",
                        "July","August","September","October","November","December"];
    const currentYear  = new Date().getFullYear();
    const currentMonth = new Date().getMonth();
    const [open, setOpen] = useState(false);
    const [year, setYear] = useState(currentYear);
    const selMonth = value ? fullMonths.indexOf(value.split(" ")[0]) : -1;
    const selYear  = value ? parseInt(value.split(" ")[1]) : -1;

    return (
        <div className="position-relative">
            <div className="input-group input-group-sm">
                <span className="input-group-text bg-white border-end-0">
                    <i className="ri-calendar-2-line text-muted fs-13" />
                </span>
                <input
                    type="text"
                    className="form-control border-start-0"
                    readOnly
                    placeholder="--- ----"
                    value={value || ""}
                    onClick={() => setOpen(p => !p)}
                    style={{ cursor: "pointer" }}
                />
            </div>
            {open && (
                <div
                    className="position-absolute bg-white border rounded-3 shadow-lg"
                    style={{ zIndex: 1300, width: 230, top: "100%", left: 0, marginTop: 6 }}
                    onMouseDown={e => e.preventDefault()}
                >
                    <div className="d-flex align-items-center justify-content-between px-3 pt-3 pb-2 border-bottom">
                        <button className="btn btn-sm btn-light rounded-circle p-1" style={{ width: 28, height: 28 }}
                            onClick={() => setYear(y => y - 1)}>
                            <i className="ri-arrow-left-s-line" />
                        </button>
                        <span className="fw-bold fs-14 text-dark">{year}</span>
                        <button className="btn btn-sm btn-light rounded-circle p-1" style={{ width: 28, height: 28 }}
                            onClick={() => setYear(y => y + 1)}>
                            <i className="ri-arrow-right-s-line" />
                        </button>
                    </div>
                    <div className="p-2" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 3 }}>
                        {months.map((m, idx) => {
                            const isSel = idx === selMonth && year === selYear;
                            return (
                                <button key={m}
                                    className={`btn btn-sm py-1 px-0 fs-12 fw-medium ${isSel ? "btn-primary" : "btn-light"}`}
                                    style={{ borderRadius: 6 }}
                                    onClick={() => { onChange(`${fullMonths[idx]} ${year}`); setOpen(false); }}
                                >{m}</button>
                            );
                        })}
                    </div>
                    <div className="d-flex justify-content-between px-3 py-2 border-top">
                        <button className="btn btn-link btn-sm p-0 text-danger fs-12 text-decoration-none"
                            onClick={() => { onChange(""); setOpen(false); }}>
                            <i className="ri-close-circle-line me-1" />Clear
                        </button>
                        <button className="btn btn-link btn-sm p-0 text-primary fs-12 text-decoration-none"
                            onClick={() => { onChange(`${fullMonths[currentMonth]} ${currentYear}`); setOpen(false); }}>
                            <i className="ri-time-line me-1" />This month
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};



interface candidatePaymentProps {
    candidateId: number | string;
    coursesLoading: boolean;
    paymentType: string;
    courseSearch: any;
    paymentMode: any;
    salesUsers: any;
    set: any;
    form: any;
    states: any;
    setCourseSearch: any;
    setShowCourseDD: any;
    setSelectedCourse: any;
    setSelectedSubject?: any;
    setSubjects?: any;
    setShowForm: any;
    selectedCourse: any;
    showCourseDD: any;
    courses: any;
    handleSelectCourse: any;
    subjectRef?: any;
    showForm: any;
    formRef: any;
    setPaymentMode: any;
    currencies: any;
    selectedCurrency: any;
    setSelectedCurrency: any;
    isSubmitting: any;
    handleSubmit: any;
    subjectsLoading?: any;
    subjects?: any;
    selectedSubject?: any;
    handleSelectSubject?: any;
}



export const CandidatePayment = ({
    candidateId, paymentType, coursesLoading, courseSearch, paymentMode,
    salesUsers, set, form, states, setCourseSearch, setShowCourseDD,
    setSelectedCourse, setSelectedSubject, setSubjects, setShowForm,
    selectedCourse, showCourseDD, courses, handleSelectCourse, subjectRef,
    showForm, formRef, setPaymentMode, currencies, selectedCurrency,
    setSelectedCurrency, isSubmitting, handleSubmit, subjectsLoading,
    subjects, selectedSubject, handleSelectSubject,
}: candidatePaymentProps) => {



    const fLabel = (text: string, required = false) => (
        <Label className="form-label fs-12 fw-semibold text-uppercase text-muted mb-1" style={{ letterSpacing: "0.4px" }}>
            {text}{required && <span className="text-danger ms-1">*</span>}
        </Label>
    );

    const fInput = (label: string, key: string, type = "text") => (
        <div>
            {fLabel(label)}
            <Input type={type as any} className="form-control-sm"
                value={(form as any)[key]} onChange={e => set(key, e.target.value)} />
        </div>
    );

    const fFile = () => (
        <div>
            {fLabel("Payment Proof")}
            <div className="position-relative">
                <Input type="file" className="form-control-sm"
                    onChange={e => set("paymentProof", e.target.files?.[0] || null)} />
            </div>
        </div>
    );

    const fSaleMonth = () => (
        <div>
            {fLabel("Sale Month")}
            <SaleMonthPicker value={form.saleMonth} onChange={v => set("saleMonth", v)} />
        </div>
    );

    const fState = () => (
        <div>
            {fLabel("State")}
            <select className="form-select form-select-sm" value={form.stateId}
                onChange={e => set("stateId", e.target.value)}>
                <option key="state-default" value="">Please Select</option>
                {states.map((s: any) => (
                    <option key={s.StateId || s.id} value={s.StateId || s.id}>
                        {s.state_title || s.State || s.title}
                    </option>
                ))}
            </select>
        </div>
    );

  

    const renderModeFields = () => {
        switch (paymentMode) {
            case "Cash":
                return (
                    <>
                        <Col md={6}>{fInput("Person Name", "personName")}</Col>
                        <Col md={6}>
                            {fLabel("IIMT ID")}
                            <select className="form-select form-select-sm" value={form.iimtId}
                                onChange={e => set("iimtId", e.target.value)}>
                                <option key="iimt-default" value="">Select...</option>
                                {salesUsers.map((u: any) => (
                                    <option key={u.UserId || u.id} value={u.UserId || u.id}>
                                        {u.FirstName && u.LastName ? `${u.FirstName} ${u.LastName}` : u.name || u.UserName}
                                    </option>
                                ))}
                            </select>
                        </Col>
                        <Col md={6}>{fInput("Payment Reference No", "paymentRefNo")}</Col>
                        <Col md={6}>{fFile()}</Col>
                        <Col md={6}>{fSaleMonth()}</Col>
                    </>
                );
            case "Deposit":
                return (
                    <>
                        <Col md={6}>{fInput("Account No", "accountNo")}</Col>
                        <Col md={6}>{fInput("Payment Reference No", "paymentRefNo")}</Col>
                        <Col md={6}>{fFile()}</Col>
                        <Col md={6}>{fSaleMonth()}</Col>
                    </>
                );
            case "Online":
                return (
                    <>
                        <Col md={6}>
                            {fLabel("Gateway")}
                            <select className="form-select form-select-sm" value={form.gateway}
                                onChange={e => set("gateway", e.target.value)}>
                                <option key="gateway-default" value="">Please Select</option>
                                {GATEWAY_OPTIONS.map(g => <option key={g} value={g}>{g}</option>)}
                            </select>
                        </Col>
                        <Col md={6}>{fInput("Payment Reference No", "paymentRefNo")}</Col>
                        <Col md={6}>{fFile()}</Col>
                        <Col md={6}>{fSaleMonth()}</Col>
                    </>
                );
            case "NEFT":
                return (
                    <>
                        <Col md={6}>{fInput("UTR No", "utrNo")}</Col>
                        <Col md={6}>{fInput("Payment Reference No", "paymentRefNo")}</Col>
                        <Col md={6}>{fFile()}</Col>
                        <Col md={6}>{fSaleMonth()}</Col>
                    </>
                );
            case "Cheque_DD":
                return (
                    <>
                        <Col md={6}>{fInput("Account No", "accountNo")}</Col>
                        <Col md={6}>{fInput("Bank Name", "bankName")}</Col>
                        <Col md={6}>{fInput("Cheque No", "chequeNo")}</Col>
                        <Col md={6}>{fInput("Payment Reference No", "paymentRefNo")}</Col>
                        <Col md={6}>{fFile()}</Col>
                        <Col md={6}>{fSaleMonth()}</Col>
                    </>
                );
            default: return null;
        }
    };

    const filteredCourses = useMemo(() => courses.filter((c: any) =>
        (c.CourseTitle || c.CourseName || "").toLowerCase().includes(courseSearch.toLowerCase())
    ),[courses,courseSearch]);

    const subjectOptions = useMemo(() =>subjects?.map((s: any) => ({
        value: s.SubjectId,
        label: s.SubjectCode ? `${s.SubjectTitle} (${s.SubjectCode})` : s.SubjectTitle,
    })),[subjects]);

    const currencyOptions = useMemo(() =>currencies.map((c: any) => ({
        value: c.CurrencyId || c.id,
        label: `${c.Currency}${c.CurrencyCode ? ` (${c.CurrencyCode})` : ""}`,
    })),[currencies]);


    return (
        <Row className="justify-content-center">
            <Col lg={10}>

                <Card className="border-0 shadow-sm mb-3" style={{ borderRadius: 16 }}>
                    <CardBody className="p-4">

                        
                        <div className="d-flex align-items-center gap-3 mb-4">
                            <div className="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                                style={{ width: 44, height: 44, background: "linear-gradient(135deg, #e8f0fe 0%, #c7d9fd 100%)" }}>
                                <i className="ri-secure-payment-line text-primary fs-20" />
                            </div>
                            <div>
                                <h5 className="mb-0 fw-bold text-dark">{paymentType}</h5>
                                <span className="text-muted fs-13">
                                    Candidate:{" "}
                                    <span className="badge bg-primary-subtle text-primary fw-semibold ms-1">
                                        #{candidateId}
                                    </span>
                                </span>
                            </div>
                        </div>

              
                       <div className="d-flex align-items-center gap-2 mb-4">
                            {[
                                { n: 1, label: "Course",  done: !!selectedCourse },
                                ...(subjects && subjects.length > 0 ? [{ n: 2, label: "Subject", done: !!selectedSubject }] : []),
                                { n: subjects && subjects.length > 0 ? 3 : 2, label: "Payment", done: false },
                            ].map((step, i, arr) => {
                                const active = step.label === "Course"
                                    ? !selectedCourse
                                    : step.label === "Subject"
                                    ? !!selectedCourse && !selectedSubject
                                    : showForm;
                                return (
                                    <React.Fragment key={step.n}>
                                        <div className={`d-flex align-items-center gap-2 px-3 py-1 rounded-pill fs-12 fw-semibold
                                            ${step.done || active
                                                ? step.done ? "bg-success-subtle text-success" : "bg-primary-subtle text-primary"
                                                : "bg-light text-muted"}`}
                                            style={{ border: "1px solid", borderColor: step.done ? "#a3cfbb" : active ? "#b6d0f7" : "#e2e8f0" }}>
                                            <span className={`rounded-circle d-flex align-items-center justify-content-center fw-bold
                                                ${step.done ? "bg-success text-white" : active ? "bg-primary text-white" : "bg-light text-muted"}`}
                                                style={{ width: 18, height: 18, fontSize: 10 }}>
                                                {step.done ? <i className="ri-check-line" style={{ fontSize: 10 }} /> : step.n}
                                            </span>
                                            {step.label}
                                        </div>
                                        {i < arr.length - 1 && <i className="ri-arrow-right-s-line text-muted fs-16" />}
                                    </React.Fragment>
                                );
                            })}
                        </div>
                       
                        <div className="mb-4">
                            <label className="form-label fs-12 fw-semibold text-uppercase text-muted mb-1" style={{ letterSpacing: "0.4px" }}>
                                Select Course <span className="text-danger">*</span>
                            </label>
                            <div className="position-relative">
                                <div className="input-group">
                                    <span className="input-group-text bg-white border-end-0"
                                        style={{ borderRadius: "8px 0 0 8px" }}>
                                        {coursesLoading
                                            ? <Spinner size="sm" color="primary" />
                                            : <i className="ri-book-open-line text-muted" />}
                                    </span>
                                    <input
                                        type="text"
                                        className="form-control border-start-0"
                                        placeholder="Search and select a course..."
                                        value={courseSearch}
                                        style={{ borderRadius: "0 8px 8px 0" }}
                                     onChange={e => {
                                            setCourseSearch(e.target.value);
                                            setShowCourseDD(true);
                                            if (!e.target.value) {
                                                setSelectedCourse(null);
                                                setSelectedSubject?.(null);
                                                setSubjects?.([]);
                                                setShowForm(false);
                                            }
                                        }}
                                        onFocus={() => setShowCourseDD(true)}
                                        onBlur={() => setTimeout(() => setShowCourseDD(false), 200)}
                                    />
                                    {selectedCourse && (
                                        <button className="btn btn-sm btn-light border ms-1" type="button"
                                            style={{ borderRadius: 8 }}
                                            onClick={() => {
                                                setSelectedCourse(null);
                                                setCourseSearch("");
                                                setSelectedSubject?.(null);
                                                setSubjects?.([]);
                                                setShowForm(false);
                                            }}>
                                            <i className="ri-close-line" />
                                        </button>
                                    )}
                                </div>

                             
                                {showCourseDD && filteredCourses.length > 0 && (
                                    <ul className="list-group position-absolute w-100 shadow-lg"
                                        style={{ zIndex: 1050, maxHeight: 220, overflowY: "auto", top: "100%", borderRadius: 10, marginTop: 4, border: "1px solid #e2e8f0" }}>
                                        {filteredCourses.map((course: any, idx: number) => (
                                            <li key={idx}
                                                className="list-group-item list-group-item-action d-flex justify-content-between align-items-center py-2 px-3 border-0"
                                                style={{ cursor: "pointer", borderBottom: "1px solid #f1f5f9" }}
                                                onMouseDown={() => handleSelectCourse(course)}>
                                                <div className="d-flex align-items-center gap-2">
                                                    <div className="rounded-circle bg-primary-subtle d-flex align-items-center justify-content-center flex-shrink-0"
                                                        style={{ width: 28, height: 28 }}>
                                                        <i className="ri-book-line text-primary fs-12" />
                                                    </div>
                                                    <span className="fs-13 fw-medium">{course.CourseTitle || course.CourseName}</span>
                                                </div>
                                                <span className="badge bg-light text-muted border fs-11 fw-normal">
                                                    #{course.CourseId}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                )}

                                {showCourseDD && !coursesLoading && filteredCourses.length === 0 && courseSearch && (
                                    <ul className="list-group position-absolute w-100 shadow"
                                        style={{ zIndex: 1050, top: "100%", borderRadius: 10, marginTop: 4 }}>
                                        <li className="list-group-item text-muted fs-13 text-center py-4 border-0">
                                            <i className="ri-search-line d-block fs-24 mb-1 opacity-40" />
                                            No courses found for "{courseSearch}"
                                        </li>
                                    </ul>
                                )}
                            </div>
                        </div>

                    
                      {selectedCourse && subjects && subjects.length > 0 && (
                            <div ref={subjectRef as any}>
                                <label className="form-label fs-12 fw-semibold text-uppercase text-muted mb-1" style={{ letterSpacing: "0.4px" }}>
                                    Select Subject <span className="text-danger">*</span>
                                </label>
                                <Select
                                    classNamePrefix="react-select"
                                    isSearchable
                                    isClearable
                                    placeholder={subjectsLoading ? "Loading subjects…" : "Search and select a subject"}
                                    isLoading={subjectsLoading}
                                    options={subjectOptions}
                                    value={selectedSubject}
                                    onChange={(opt: any) => handleSelectSubject(opt)}
                                    styles={{
                                        control: (base: any) => ({
                                            ...base,
                                            borderRadius: 8,
                                            borderColor: "#dee2e6",
                                            boxShadow: "none",
                                            "&:hover": { borderColor: "#86b7fe" },
                                        }),
                                        option: (base: any, state: any) => ({
                                            ...base,
                                            backgroundColor: state.isSelected ? "#0d6efd" : state.isFocused ? "#e8f0fe" : "white",
                                            borderRadius: 6,
                                        }),
                                    }}
                                />
                            </div>
                        )}
                    </CardBody>
                </Card>

        
                {showForm && (
                    <Card ref={formRef as any} className="border-0 shadow-sm" style={{ borderRadius: 16 }}>
                        <CardBody className="p-4">

                            {/* Section header */}
                            <div className="d-flex align-items-center gap-2 mb-4">
                                <div className="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                                    style={{ width: 36, height: 36, background: "linear-gradient(135deg, #fff3cd 0%, #ffeaa7 100%)" }}>
                                    <i className="ri-wallet-3-line text-warning fs-18" />
                                </div>
                                <div>
                                    <p className="mb-0 fw-bold text-dark fs-15">Payment Details</p>
                                    <p className="mb-0 text-muted fs-12">Select a payment mode and fill in the details</p>
                                </div>
                            </div>

                            
                            <div className="d-flex gap-2 mb-4 flex-wrap">
                                {PAYMENT_MODES.map(mode => {
                                    const meta = PAYMENT_MODE_META[mode];
                                    const isActive = paymentMode === mode;
                                    return (
                                        <button
                                            key={mode}
                                            type="button"
                                            onClick={() => setPaymentMode(mode)}
                                            className={`btn btn-sm d-flex align-items-center gap-1 fw-semibold fs-12`}
                                            style={{
                                                borderRadius: 20,
                                                padding: "6px 14px",
                                                border: isActive ? "2px solid #0d6efd" : "2px solid #e2e8f0",
                                                background: isActive ? "#e8f0fe" : "white",
                                                color: isActive ? "#0d6efd" : "#64748b",
                                                transition: "all 0.15s ease",
                                                boxShadow: isActive ? "0 0 0 3px rgba(13,110,253,0.1)" : "none",
                                            }}
                                        >
                                            <i className={`${meta.icon} fs-14`} />
                                            {meta.label}
                                        </button>
                                    );
                                })}
                            </div>

                           

                            {/* Form fields */}
                            <div className="rounded-3 p-3" style={{ background: "#f8fafc", border: "1px solid #e8edf2" }}>
                                <Row className="g-3">

                                    {/* Always-present fields */}
                                    <Col md={3}>
                                        {fLabel("Payment Date", true)}
                                        <Input type="date" className="form-control-sm"
                                            value={form.paymentDate}
                                            onChange={e => set("paymentDate", e.target.value)} />
                                    </Col>
                                    <Col md={3}>
                                        {fLabel("Amount", true)}
                                        <div className="input-group input-group-sm">
                                            <span className="input-group-text bg-white">₹</span>
                                            <Input type="number" className="form-control border-start-0"
                                                value={form.amount}
                                                onChange={e => set("amount", e.target.value)} />
                                        </div>
                                    </Col>
                                    <Col md={3}>
                                        {fLabel("Currency")}
                                        <select className="form-select form-select-sm" value={form.currencyId}
                                            onChange={e => {
                                                set("currencyId", e.target.value);
                                                const opt = currencyOptions.find((c: any) => String(c.value) === e.target.value);
                                                setSelectedCurrency(opt || null);
                                            }}>
                                            <option key="gateway-default" value="">Please Select</option>
                                            {currencies.map((c: any) => (
                                                <option key={c.CurrencyId || c.id} value={c.CurrencyId || c.id}>
                                                    {c.Currency}{c.CurrencyCode ? ` (${c.CurrencyCode})` : ""}
                                                </option>
                                            ))}
                                        </select>
                                    </Col>
                                    <Col md={3}>{fState()}</Col>

                                    {/* Divider */}
                                    <Col md={12}>
                                        <hr className="my-1" style={{ borderColor: "#e2e8f0" }} />
                                    </Col>

                                    {/* Mode-specific fields */}
                                    {renderModeFields()}
                                </Row>
                            </div>

                            {/* Action buttons */}
                            <div className="d-flex align-items-center justify-content-between mt-4 pt-3"
                                style={{ borderTop: "1px solid #f1f5f9" }}>
                                <button
                                    type="button"
                                    className="btn btn-sm d-flex align-items-center gap-1 text-muted"
                                    style={{ background: "transparent", border: "none" }}
                                  onClick={() => { setShowForm(false); setSelectedSubject?.(null); }}
                                    disabled={isSubmitting}
                                >
                                    <i className="ri-arrow-left-line" /> Back
                                </button>

                                <div className="d-flex gap-2">
                                    <Button color="light" 
                                        style={{ borderRadius: 8, minWidth: 80 }}
                                       onClick={() => { setShowForm(false); setSelectedSubject?.(null); }}
                                        disabled={isSubmitting}>
                                        Cancel
                                    </Button>
                                    <Button color="primary" 
                                        style={{ borderRadius: 8, minWidth: 110, background: "linear-gradient(135deg, #0d6efd 0%, #0a58ca 100%)", border: "none" }}
                                        onClick={handleSubmit}
                                        disabled={isSubmitting}>
                                        {isSubmitting ? (
                                            <><Spinner size="sm" className="me-1" />Submitting…</>
                                        ) : (
                                            <><i className=""/>Submit</>
                                        )}
                                    </Button>
                                </div>
                            </div>

                        </CardBody>
                    </Card>
                )}

            </Col>
        </Row>
    );
};
