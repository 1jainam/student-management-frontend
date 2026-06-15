import React, { useState, useEffect } from "react";
import {
    Modal, ModalHeader, ModalBody, ModalFooter, Button, Row, Col,
} from "reactstrap";
import { toast } from "react-toastify";
import { apiClient } from "helpers/api_helper";
import Select from "react-select";

// ─── Options ──────────────────────────────────────────────────────────────────
const TASK_TYPE_OPTIONS = [
    { value: "", label: "Select" },
    { value: "Inside Portal", label: "Inside Portal" },
    { value: "Outside Portal", label: "Outside Portal" },
];

const PORTAL_TASK_OPTIONS = [
    { value: "", label: "Select" },
    { value: "Tickets", label: "Tickets" },
    { value: "Profile Approval", label: "Profile Approval" },
    { value: "Exams", label: "Exams" },
];

const CATEGORY_OPTIONS = [
    { value: "", label: "Select" },
    { value: "Regular Task", label: "Regular Task" },
    { value: "Strategic Task", label: "Strategic Task" },
    { value: "New Task", label: "New Task" },
    { value: "Old Pending Task", label: "Old Pending Task" },
    { value: "Task Taken in Advance", label: "Task Taken in Advance" },
];

const SELECT_TYPE_OPTIONS = [
    { value: "", label: "-- Select Option --" },
    { value: "Number", label: "Number" },
    { value: "Percentage", label: "Percentage" },
];

const PERCENTAGE_OPTIONS = [
    { value: "0", label: "0%" },
    ...Array.from({ length: 20 }, (_, i) => {
        const val = (i + 1) * 5;
        return { value: String(val), label: `${val}%` };
    }),
];

const STATUS_OPTIONS = [
    { value: "Draft", label: "Draft" },
    { value: "Pending", label: "Pending" },
    { value: "Ongoing", label: "Ongoing" },
    { value: "Completed", label: "Completed" },
];

const EDIT_STATUS_OPTIONS = STATUS_OPTIONS.filter(option => option.value !== "Draft");
// ─── Helpers ──────────────────────────────────────────────────────────────────
const AVATAR_COLORS = ["#6366f1", "#10b981", "#f59e0b", "#ef4444", "#3b82f6", "#8b5cf6", "#ec4899"];
const avatarColor = (name: string) => AVATAR_COLORS[name.charCodeAt(0) % AVATAR_COLORS.length];

const getInitials = (name: string) => {
    if (!name || name === "—") return "?";
    const parts = name.split(" ");
    return (parts[0]?.[0] || "") + (parts[1]?.[0] || "");
};
const today = () => new Date(Date.now()).toISOString().slice(0, 10);

// ─── Props ────────────────────────────────────────────────────────────────────
export interface TaskModalProps {
    isOpen: boolean;
    toggle: () => void;
    onSuccess: () => void;
    userOptions: { value: string; label: string }[];
    viewerOptions: { value: string; label: string }[];
    editId?: number | null;
    currentUserId: string;
}

// ─── Component ────────────────────────────────────────────────────────────────
const TaskModal: React.FC<TaskModalProps> = ({
    isOpen, toggle, onSuccess, userOptions, viewerOptions, editId, currentUserId
}) => {
    const isEdit = !!editId;
    const [viewerSearch, setViewerSearch] = useState("");
    const [assignSearch, setAssignSearch] = useState("");

    const defaultForm = {
        taskType: null as any,
        portalTask: null as any,
        evidenceFile: null as File | null,
        reportFile: null as File | null,
        reportMandatory: false,
        assignTo: [] as any[],
        category: null as any,
        viewers: [] as any[],
        subCategory: "",
        details: "",
        selectType: null as any,
        numbers: "",
        percentage: null as any,
        status: { value: "", label: "" } as any,
        priority: null as any,
        deadlineDate: "",
        startDate: "",
        expectedCompletion: "",
        justification: "",
    };

    const [form, setForm] = useState(defaultForm);
    const [loadingEdit, setLoadingEdit] = useState(false);

    const set = (key: string, val: any) => setForm(f => ({ ...f, [key]: val }));

    const isInsidePortal = form.taskType?.value === "Inside Portal";
    const isOutsidePortal = form.taskType?.value === "Outside Portal";
    const isNumber = form.selectType?.value === "Number";
    const isPercentage = form.selectType?.value === "Percentage";

    useEffect(() => {
        if (!isOpen) return;
        if (!isEdit || !editId) {
            const currentUserOption = userOptions.find(u => String(u.value) === currentUserId);
            setForm({ ...defaultForm, assignTo: currentUserOption ? [currentUserOption] : [] });
            return;
        }
        setLoadingEdit(true);
        apiClient.get(`/reporting_task_edit/${editId}`)
            .then((res: any) => {
                const t = res?.data?.task || res?.data || {};
                const typeVal = t.type === "0" ? "Inside Portal" : t.type === "1" ? "Outside Portal" : "";
                setForm({
                    taskType: typeVal ? { value: typeVal, label: typeVal } : null,
                    portalTask: t.portal_task ? { value: t.portal_task, label: t.portal_task } : null,
                    evidenceFile: null,
                    reportFile: null,
                    reportMandatory: t.report_mandatory === "1" || t.report_mandatory === true,
                    assignTo: t.assignee
                        ? [{ value: String(t.AssignTo || t.assignee?.UserId), label: `${t.assignee?.FirstName || ""} ${t.assignee?.LastName || ""}`.trim() }]
                        : [],
                    category: t.category ? { value: t.category, label: t.category } : null,
                    viewers: (t.viewer_users || []).map((v: any) => ({
                        value: String(v.UserId),
                        label: `${v.FirstName || ""} ${v.LastName || ""}`.trim(),
                    })),
                    subCategory: t.subcategory || "",
                    details: t.details || "",
                    selectType: t.type_selector ? { value: t.type_selector, label: t.type_selector } : null,
                    numbers: t.numbers || "",
                    percentage: t.complete_per != null ? { value: String(t.complete_per), label: `${t.complete_per}%` } : null,
                    status: t.status ? { value: t.status, label: t.status } : { value: "", label: "" },
                    priority: t.priority ? { value: t.priority, label: t.priority } : null,
                    deadlineDate: t.deadline_date ? t.deadline_date.slice(0, 10) : "",
                    startDate: t.start_date ? t.start_date.slice(0, 10) : "",
                    expectedCompletion: t.expected_completion ? t.expected_completion.slice(0, 10) : "",
                    justification: t.justification || "",
                });
            })
            .catch(() => toast.error("Failed to load task details."))
            .finally(() => setLoadingEdit(false));
    }, [isOpen, editId, userOptions, currentUserId]);

    const buildPayload = (submit: string) => {
        if (isEdit) {
            const isDraft = form.status?.value === "Draft";
            const fd = new FormData();
            fd.append("submit", submit);

            if (isDraft) {
                // Draft: send all fields
                fd.append("type", isInsidePortal ? "0" : "1");
                fd.append("portal_task", isInsidePortal ? (form.portalTask?.value || "") : "");
                fd.append("viewer", JSON.stringify(form.viewers.map((v: any) => v.value)));
                fd.append("AssignTo", form.assignTo.map((v: any) => v.value).join(","));
                fd.append("category", form.category?.value || "");
                fd.append("subcategory", form.subCategory);
                fd.append("details", form.details);
                fd.append("deadline_date", form.deadlineDate ? `${form.deadlineDate} 00:00:00` : "");
                fd.append("start_date", form.startDate ? `${form.startDate} 00:00:00` : "");
                fd.append("expected_completion", form.expectedCompletion ? `${form.expectedCompletion} 00:00:00` : "");
                fd.append("report_mandatory", isOutsidePortal && form.reportMandatory ? "1" : "0");
                if (form.evidenceFile) fd.append("evidence", form.evidenceFile);
                if (form.reportFile) fd.append("report", form.reportFile);
            } else {

                if (isOutsidePortal && form.evidenceFile) fd.append("evidence", form.evidenceFile);
                if (isOutsidePortal && form.reportFile) fd.append("report", form.reportFile);
            }

            fd.append("type_selector", form.selectType?.value || "");
            fd.append("numbers", isNumber ? form.numbers : "");
            fd.append("complete_per", isPercentage ? (form.percentage?.value || "0") : "0");
            fd.append("status", form.status?.value || "");
            fd.append("justification", form.justification);
             fd.append("deadline_date", form.deadlineDate ? `${form.deadlineDate} 00:00:00` : "");
            return fd;
        }
        return {
            viewer: form.viewers.map((v: any) => v.value),
            submit,
            status: form.status?.value || "",
            priority: form.priority?.value || "",
            AssignTo: form.assignTo.map((v: any) => v.value).join(","),
            type: isInsidePortal ? "0" : "1",
            portal_task: isInsidePortal ? (form.portalTask?.value || "") : "",
            type_selector: form.selectType?.value || "",
            report_mandatory: isOutsidePortal && form.reportMandatory ? "1" : "0",
            category: form.category?.value || "",
            subcategory: form.subCategory,
            details: form.details,
            numbers: isNumber ? form.numbers : "",
            complete_per: isPercentage ? (form.percentage?.value || "0") : "0",
            deadline_date: form.deadlineDate ? `${form.deadlineDate} 00:00:00` : "",
            start_date: form.startDate ? `${form.startDate} 00:00:00` : "",
            expected_completion: form.expectedCompletion ? `${form.expectedCompletion} 00:00:00` : "",
            justification: form.justification,
        };
    };

    const handleSubmit = async () => {
        try {
            const payload = buildPayload("save");
            if (isEdit) {
                await apiClient.create(`/reporting_task_update/${editId}`, payload);
                toast.success("Task updated successfully.");
            } else {
                await apiClient.create(`/reporting_task_add`, payload);
                toast.success("Task created successfully.");
            }
            toggle();
            onSuccess();
        } catch {
            toast.error(isEdit ? "Failed to update task." : "Failed to create task.");
        }
    };

    const handleSaveDraft = async () => {
        try {
            const payload = buildPayload("draft");
            if (isEdit) {
                await apiClient.create(`/reporting_task_update/${editId}`, { ...payload, status: "Draft" });
            } else {
                await apiClient.create(`/reporting_task_add`, { ...payload, status: "Draft" });
            }
            toast.success("Task saved as draft.");
            toggle();
            onSuccess();
        } catch {
            toast.error("Failed to save draft.");
        }
    };

    const ReadOnlyField = ({ label, value }: { label: string; value: string }) => (
        <Col md={6}>
            <label className="form-label fw-semibold fs-13 text-muted">{label}</label>
            <div className="form-control fs-13 bg-light text-muted" style={{ cursor: "not-allowed", minHeight: 38 }}>
                {value || "—"}
            </div>
        </Col>
    );

    return (
        <Modal backdrop isOpen={isOpen} toggle={toggle} centered size="lg" scrollable>
            <ModalHeader toggle={toggle} className="text-white p-3 border-0">
                <span className="fw-bold fs-16">
                    <i className={`${isEdit ? "ri-pencil-line" : "ri-task-line"} me-2`} />
                    {isEdit ? "Update Task" : "Create Task"}
                </span>
            </ModalHeader>
            <ModalBody className="p-4 bg-light">
                {loadingEdit ? (
                    <div className="text-center py-5">
                        <div className="spinner-border text-primary" role="status" />
                        <p className="mt-2 text-muted fs-13">Loading task details...</p>
                    </div>
                ) : isEdit ? (
                    form.status?.value === "Draft" ? (
                        // ── DRAFT: All fields fully editable ──
                        <Row className="g-3">
                            <Col md={6}>
                                <label className="form-label fw-semibold fs-13 text-muted">Task Type</label>
                                <Select options={TASK_TYPE_OPTIONS} value={form.taskType} onChange={(v: any) => set("taskType", v)} placeholder="Select" isClearable classNamePrefix="react-select" />
                            </Col>
                            {isInsidePortal && (
                                <Col md={6}>
                                    <label className="form-label fw-semibold fs-13 text-muted">Select Task (Within Portal)</label>
                                    <Select options={PORTAL_TASK_OPTIONS} value={form.portalTask} onChange={(v: any) => set("portalTask", v)} placeholder="Select" classNamePrefix="react-select" />
                                </Col>
                            )}
                            {isOutsidePortal && (
                                <Col md={6}>
                                    <label className="form-label fw-semibold fs-13 text-muted">Evidence Screenshot</label>
                                    <input type="file" className="form-control fs-13" accept="image/*,.pdf" onChange={e => set("evidenceFile", e.target.files?.[0] || null)} />
                                </Col>
                            )}
                            {isOutsidePortal && (
                                <Col md={6} className="d-flex flex-column justify-content-end">
                                    <label className="form-label fw-semibold fs-13 text-muted">Report Requirement</label>
                                    <div className="form-check">
                                        <input type="checkbox" className="form-check-input" id="reportMandatoryEdit" checked={form.reportMandatory} onChange={e => set("reportMandatory", e.target.checked)} />
                                        <label className="form-check-label fs-13" htmlFor="reportMandatoryEdit">Mandatory</label>
                                    </div>
                                </Col>
                            )}
                            <Col md={6}>
                                <label className="form-label fw-semibold fs-13 text-muted">Category</label>
                                <Select options={CATEGORY_OPTIONS} value={form.category} onChange={(v: any) => set("category", v)} placeholder="Select" isClearable classNamePrefix="react-select" />
                            </Col>
                            <Col md={6}>
                                <label className="form-label fw-semibold fs-13 text-muted">Assigned To</label>
                                <div className="bg-white border rounded p-0" style={{ maxHeight: 180, overflow: "hidden", display: "flex", flexDirection: "column" }}>
                                    <div className="p-2 border-bottom bg-light">
                                        <input type="text" className="form-control form-control-sm fs-12" placeholder="Search assigned user..." value={assignSearch} onChange={(e) => setAssignSearch(e.target.value)} />
                                    </div>
                                    <div className="p-3" style={{ overflowY: "auto" }}>
                                        {[...userOptions.filter(u => u.value !== "myself" && u.label.toLowerCase().includes(assignSearch.toLowerCase()))].sort((a, b) => {
                                            const aChecked = form.assignTo.some((x: any) => x.value === a.value);
                                            const bChecked = form.assignTo.some((x: any) => x.value === b.value);
                                            return aChecked === bChecked ? 0 : aChecked ? -1 : 1;
                                        }).map(user => {
                                            const isChecked = form.assignTo.some((a: any) => a.value === user.value);
                                            return (
                                                <div key={user.value} className="d-flex align-items-center gap-2 mb-2 cursor-pointer" onClick={() => set("assignTo", isChecked ? [] : [user])}>
                                                    <input type="radio" className="form-check-input mt-0" checked={isChecked} readOnly />
                                                    <div className="avatar-xs rounded-circle d-flex align-items-center justify-content-center text-white fw-bold fs-11"
                                                        style={{ backgroundColor: avatarColor(user.label), width: 28, height: 28 }}>
                                                        {getInitials(user.label).toUpperCase()}
                                                    </div>
                                                    <span className="fs-13 fw-medium text-dark">{user.label}</span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </Col>
                            <Col md={6}>
                                <label className="form-label fw-semibold fs-13 text-muted">Viewers</label>
                                <div className="bg-white border rounded p-0" style={{ maxHeight: 180, overflow: "hidden", display: "flex", flexDirection: "column" }}>
                                    <div className="p-2 border-bottom bg-light">
                                        <input type="text" className="form-control form-control-sm fs-12" placeholder="Search viewers..." value={viewerSearch} onChange={(e) => setViewerSearch(e.target.value)} />
                                    </div>
                                    <div className="p-3" style={{ overflowY: "auto" }}>
                                        {[...viewerOptions
                                            .filter(user => user.label.toLowerCase().includes(viewerSearch.toLowerCase()))]
                                            .sort((a, b) => {
                                                const aChecked = form.viewers.some((v: any) => v.value === a.value);
                                                const bChecked = form.viewers.some((v: any) => v.value === b.value);
                                                return aChecked === bChecked ? 0 : aChecked ? -1 : 1;
                                            })
                                            .map(user => {
                                                const isChecked = form.viewers.some((v: any) => v.value === user.value);
                                                return (
                                                    <div
                                                        key={user.value}
                                                        className="d-flex align-items-center gap-2 mb-2 cursor-pointer"
                                                        onClick={() =>
                                                            set(
                                                                "viewers",
                                                                isChecked
                                                                    ? form.viewers.filter((v: any) => v.value !== user.value)
                                                                    : [...form.viewers, user]
                                                            )
                                                        }
                                                    >
                                                        <input
                                                            type="checkbox"
                                                            className="form-check-input mt-0"
                                                            checked={isChecked}
                                                            readOnly
                                                        />
                                                        <div
                                                            className="avatar-xs rounded-circle d-flex align-items-center justify-content-center text-white fw-bold fs-11"
                                                            style={{ backgroundColor: avatarColor(user.label), width: 28, height: 28 }}
                                                        >
                                                            {getInitials(user.label).toUpperCase()}
                                                        </div>
                                                        <span className="fs-13 fw-medium text-dark">{user.label}</span>
                                                    </div>
                                                );
                                            })}
                                        {viewerOptions.filter(user => user.label.toLowerCase().includes(viewerSearch.toLowerCase())).length === 0 && (
                                            <div className="text-center text-muted fs-12 py-2">No viewers found</div>
                                        )}
                                    </div>
                                </div>
                            </Col>
                            <Col md={6}>
                                <label className="form-label fw-semibold fs-13 text-muted">Due Date</label>
                                <input type="date" className="form-control fs-13" value={form.deadlineDate} min={new Date().toISOString().slice(0, 10)} onChange={e => set("deadlineDate", e.target.value)} />
                            </Col>
                            <Col md={6}>
                                <label className="form-label fw-semibold fs-13 text-muted">Status</label>
                                <Select options={STATUS_OPTIONS} value={form.status} onChange={(v: any) => set("status", v)} classNamePrefix="react-select" />
                            </Col>
                            <Col md={6}>
                                <label className="form-label fw-semibold fs-13 text-muted">Sub Category</label>
                                <input className="form-control fs-13" placeholder="e.g. Manual Typing" value={form.subCategory} onChange={e => set("subCategory", e.target.value)} />
                            </Col>
                            <Col md={12}>
                                <label className="form-label fw-semibold fs-13 text-muted">Details</label>
                                <textarea className="form-control fs-13" rows={3} value={form.details} onChange={e => set("details", e.target.value)} />
                            </Col>
                            <Col md={6}>
                                <label className="form-label fw-semibold fs-13 text-muted">Select Type</label>
                                <Select options={SELECT_TYPE_OPTIONS} value={form.selectType} onChange={(v: any) => set("selectType", v)} placeholder="-- Select Option --" isClearable classNamePrefix="react-select" />
                            </Col>
                            {isNumber && (
                                <Col md={6}>
                                    <label className="form-label fw-semibold fs-13 text-muted">Numbers (optional)</label>
                                    <input type="number" className="form-control fs-13" value={form.numbers} onChange={e => set("numbers", e.target.value)} />
                                </Col>
                            )}
                            {isPercentage && (
                                <Col md={6}>
                                    <label className="form-label fw-semibold fs-13 text-muted">Select Percentage</label>
                                    <Select options={PERCENTAGE_OPTIONS} value={form.percentage} onChange={(v: any) => set("percentage", v)} placeholder="-- Select Percentage --" isClearable classNamePrefix="react-select" />
                                </Col>
                            )}
                            {/* Start Date */}
                            <Col md={6}>
                                <label className="form-label fw-semibold fs-13 text-muted">Start Date</label>
                                <input
                                    type="date"
                                    className="form-control fs-13"
                                    value={form.startDate}
                                    min={today()}
                                    onChange={e => set("startDate", e.target.value)}
                                />
                            </Col>

                            {/* Expected Date of Completion */}

                            <Col md={6}>
                                <label className="form-label fw-semibold fs-13 text-muted">Expected Date of Completion</label>
                                <input
                                    type="date"
                                    className="form-control fs-13"
                                    value={form.expectedCompletion}
                                    min={today()}
                                    // max={form.deadlineDate || undefined}
                                    onChange={e => set("expectedCompletion", e.target.value)}
                                />
                            </Col>
                            {form.status?.value === "Pending" && (
                                <Col md={12}>
                                    <label className="form-label fw-semibold fs-13 text-muted">Justify with comments (in case of pending)</label>
                                    <textarea className="form-control fs-13" rows={3} value={form.justification} onChange={e => set("justification", e.target.value)} />
                                </Col>
                            )}
                        </Row>
                    ) : (
                        // ── NON-DRAFT EDIT: Restricted fields ──
                        <Row className="g-3">

                            <ReadOnlyField label="Task Type" value={form.taskType?.value || ""} />

                            {isInsidePortal && (
                                <>
                                    <ReadOnlyField label="Select Task (Within Portal)" value={form.portalTask?.value || ""} />
                                    <ReadOnlyField label="Category" value={form.category?.value || ""} />
                                    <ReadOnlyField label="Viewers" value={form.viewers.map((v: any) => v.label).join(", ")} />
                                    <ReadOnlyField label="Sub Category" value={form.subCategory} />
                                    <Col md={12}>
                                        <label className="form-label fw-semibold fs-13 text-muted">Details</label>
                                        <div className="form-control fs-13 bg-light text-muted" style={{ cursor: "not-allowed", minHeight: 70, whiteSpace: "pre-wrap" }}>
                                            {form.details || "—"}
                                        </div>
                                    </Col>
                                    <Col md={6}>
                                        <label className="form-label fw-semibold fs-13 text-muted">Select Type</label>
                                        <Select options={SELECT_TYPE_OPTIONS} value={form.selectType} onChange={(v: any) => set("selectType", v)} placeholder="-- Select Option --" isClearable classNamePrefix="react-select" />
                                    </Col>
                                    {isNumber && (
                                        <Col md={6}>
                                            <label className="form-label fw-semibold fs-13 text-muted">Numbers</label>
                                            <input type="number" className="form-control fs-13" value={form.numbers} onChange={e => set("numbers", e.target.value)} />
                                        </Col>
                                    )}
                                    {isPercentage && (
                                        <Col md={6}>
                                            <label className="form-label fw-semibold fs-13 text-muted">Select Percentage</label>
                                            <Select options={PERCENTAGE_OPTIONS} value={form.percentage} onChange={(v: any) => set("percentage", v)} placeholder="-- Select Percentage --" isClearable classNamePrefix="react-select" />
                                        </Col>
                                    )}
                                    <Col md={6}>
                                        <label className="form-label fw-semibold fs-13 text-muted">Status</label>
                                        <Select
                                            options={EDIT_STATUS_OPTIONS}
                                            value={form.status?.value === "Draft" ? null : form.status}
                                            onChange={(v: any) => set("status", v)}
                                            classNamePrefix="react-select"
                                        />
                                    </Col>
                                    <ReadOnlyField label="Deadline Date" value={form.deadlineDate} />
                                    <ReadOnlyField label="Start Date" value={form.startDate} />
                                    <ReadOnlyField label="Expected Date of Completion" value={form.expectedCompletion} />
                                    {form.status?.value === "Pending" && (
                                        <Col md={12}>
                                            <label className="form-label fw-semibold fs-13 text-muted">Justify with comments (in case of pending)</label>
                                            <textarea className="form-control fs-13" rows={3} value={form.justification} onChange={e => set("justification", e.target.value)} />
                                        </Col>
                                    )}
                                </>
                            )}

                            {isOutsidePortal && (
                                <>
                                    <Col md={6}>
                                        <label className="form-label fw-semibold fs-13 text-muted">Evidence Screenshot (Outside Portal)</label>
                                        <input type="file" className="form-control fs-13" accept="image/*,.pdf" onChange={e => set("evidenceFile", e.target.files?.[0] || null)} />
                                    </Col>
                                    <Col md={6}>
                                        <label className="form-label fw-semibold fs-13 text-muted">Report Attachment</label>
                                        <input type="file" className="form-control fs-13" accept="image/*,.pdf,.doc,.docx" onChange={e => set("reportFile", e.target.files?.[0] || null)} />
                                    </Col>
                                    <ReadOnlyField label="Category" value={form.category?.value || ""} />
                                    <ReadOnlyField label="Viewers" value={form.viewers.map((v: any) => v.label).join(", ")} />
                                    <ReadOnlyField label="Sub Category" value={form.subCategory} />
                                    <Col md={12}>
                                        <label className="form-label fw-semibold fs-13 text-muted">Details</label>
                                        <div className="form-control fs-13 bg-light text-muted" style={{ cursor: "not-allowed", minHeight: 70, whiteSpace: "pre-wrap" }}>
                                            {form.details || "—"}
                                        </div>
                                    </Col>
                                    <Col md={6}>
                                        <label className="form-label fw-semibold fs-13 text-muted">Select Type</label>
                                        <Select options={SELECT_TYPE_OPTIONS} value={form.selectType} onChange={(v: any) => set("selectType", v)} placeholder="-- Select Option --" isClearable classNamePrefix="react-select" />
                                    </Col>
                                    {isNumber && (
                                        <Col md={6}>
                                            <label className="form-label fw-semibold fs-13 text-muted">Numbers</label>
                                            <input type="number" className="form-control fs-13" value={form.numbers} onChange={e => set("numbers", e.target.value)} />
                                        </Col>
                                    )}
                                    {isPercentage && (
                                        <Col md={6}>
                                            <label className="form-label fw-semibold fs-13 text-muted">Select Percentage</label>
                                            <Select options={PERCENTAGE_OPTIONS} value={form.percentage} onChange={(v: any) => set("percentage", v)} placeholder="-- Select Percentage --" isClearable classNamePrefix="react-select" />
                                        </Col>
                                    )}
                                    <Col md={6}>
                                        <label className="form-label fw-semibold fs-13 text-muted">Status</label>
                                        <Select options={STATUS_OPTIONS} value={form.status} onChange={(v: any) => set("status", v)} classNamePrefix="react-select" />
                                    </Col>
                                    <ReadOnlyField label="Deadline Date" value={form.deadlineDate} />
                                    <ReadOnlyField label="Start Date" value={form.startDate} />
                                    <ReadOnlyField label="Expected Date of Completion" value={form.expectedCompletion} />
                                    {form.status?.value === "Pending" && (
                                        <Col md={12}>
                                            <label className="form-label fw-semibold fs-13 text-muted">Justify with comments (in case of pending)</label>
                                            <textarea className="form-control fs-13" rows={3} value={form.justification} onChange={e => set("justification", e.target.value)} />
                                        </Col>
                                    )}
                                </>
                            )}

                        </Row>
                    )
                ) : (

                    <Row className="g-3">
                        <Col md={6}>
                            <label className="form-label fw-semibold fs-13 text-muted">Task Type</label>
                            <Select options={TASK_TYPE_OPTIONS} value={form.taskType} onChange={(v: any) => set("taskType", v)} placeholder="Select" isClearable classNamePrefix="react-select" />
                        </Col>
                        {isInsidePortal && (
                            <Col md={6}>
                                <label className="form-label fw-semibold fs-13 text-muted">Select Task (Within Portal)</label>
                                <Select options={PORTAL_TASK_OPTIONS} value={form.portalTask} onChange={(v: any) => set("portalTask", v)} placeholder="Select" classNamePrefix="react-select" />
                            </Col>
                        )}
                        {isOutsidePortal && (
                            <Col md={6}>
                                <label className="form-label fw-semibold fs-13 text-muted">Evidence Screenshot</label>
                                <input type="file" className="form-control fs-13" accept="image/*,.pdf" onChange={e => set("evidenceFile", e.target.files?.[0] || null)} />
                            </Col>
                        )}
                        {isOutsidePortal && (
                            <Col md={6} className="d-flex flex-column justify-content-end">
                                <label className="form-label fw-semibold fs-13 text-muted">Report Requirement</label>
                                <div className="form-check">
                                    <input type="checkbox" className="form-check-input" id="reportMandatory" checked={form.reportMandatory} onChange={e => set("reportMandatory", e.target.checked)} />
                                    <label className="form-check-label fs-13" htmlFor="reportMandatory">Mandatory</label>
                                </div>
                            </Col>
                        )}
                        <Col md={6}>
                            <label className="form-label fw-semibold fs-13 text-muted">Category</label>
                            <Select options={CATEGORY_OPTIONS} value={form.category} onChange={(v: any) => set("category", v)} placeholder="Select" isClearable classNamePrefix="react-select" />
                        </Col>
                        <Col md={6}>
                            <label className="form-label fw-semibold fs-13 text-muted">Assigned To</label>
                            <div className="bg-white border rounded p-0" style={{ maxHeight: 180, overflow: "hidden", display: "flex", flexDirection: "column" }}>
                                <div className="p-2 border-bottom bg-light">
                                    <input type="text" className="form-control form-control-sm fs-12" placeholder="Search assigned user..." value={assignSearch} onChange={(e) => setAssignSearch(e.target.value)} />
                                </div>
                                <div className="p-3" style={{ overflowY: "auto" }}>
                                    {[...userOptions.filter(u => u.value !== "myself" && u.label.toLowerCase().includes(assignSearch.toLowerCase()))].sort((a, b) => {
                                        const aChecked = form.assignTo.some((x: any) => x.value === a.value);
                                        const bChecked = form.assignTo.some((x: any) => x.value === b.value);
                                        return aChecked === bChecked ? 0 : aChecked ? -1 : 1;
                                    }).map(user => {
                                        const isChecked = form.assignTo.some((a: any) => a.value === user.value);
                                        return (
                                            <div key={user.value} className="d-flex align-items-center gap-2 mb-2 cursor-pointer" onClick={() => set("assignTo", isChecked ? [] : [user])}>
                                                <input type="radio" className="form-check-input mt-0" checked={isChecked} readOnly />
                                                <div className="avatar-xs rounded-circle d-flex align-items-center justify-content-center text-white fw-bold fs-11"
                                                    style={{ backgroundColor: avatarColor(user.label), width: 28, height: 28 }}>
                                                    {getInitials(user.label).toUpperCase()}
                                                </div>
                                                <span className="fs-13 fw-medium text-dark">{user.label}</span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </Col>
                        <Col md={6}>
                            <label className="form-label fw-semibold fs-13 text-muted">Viewers</label>
                            <div className="bg-white border rounded p-0" style={{ maxHeight: 180, overflow: "hidden", display: "flex", flexDirection: "column" }}>
                                <div className="p-2 border-bottom bg-light">
                                    <input type="text" className="form-control form-control-sm fs-12" placeholder="Search viewers..." value={viewerSearch} onChange={(e) => setViewerSearch(e.target.value)} />
                                </div>
                                <div className="p-3" style={{ overflowY: "auto" }}>
                                    {[...viewerOptions
                                        .filter(user => user.label.toLowerCase().includes(viewerSearch.toLowerCase()))]
                                        .sort((a, b) => {
                                            const aChecked = form.viewers.some((v: any) => v.value === a.value);
                                            const bChecked = form.viewers.some((v: any) => v.value === b.value);
                                            return aChecked === bChecked ? 0 : aChecked ? -1 : 1;
                                        })
                                        .map(user => {
                                            const isChecked = form.viewers.some((v: any) => v.value === user.value);
                                            return (
                                                <div
                                                    key={user.value}
                                                    className="d-flex align-items-center gap-2 mb-2 cursor-pointer"
                                                    onClick={() =>
                                                        set(
                                                            "viewers",
                                                            isChecked
                                                                ? form.viewers.filter((v: any) => v.value !== user.value)
                                                                : [...form.viewers, user]
                                                        )
                                                    }
                                                >
                                                    <input
                                                        type="checkbox"
                                                        className="form-check-input mt-0"
                                                        checked={isChecked}
                                                        readOnly
                                                    />
                                                    <div
                                                        className="avatar-xs rounded-circle d-flex align-items-center justify-content-center text-white fw-bold fs-11"
                                                        style={{ backgroundColor: avatarColor(user.label), width: 28, height: 28 }}
                                                    >
                                                        {getInitials(user.label).toUpperCase()}
                                                    </div>
                                                    <span className="fs-13 fw-medium text-dark">{user.label}</span>
                                                </div>
                                            );
                                        })}
                                    {viewerOptions.filter(user => user.label.toLowerCase().includes(viewerSearch.toLowerCase())).length === 0 && (
                                        <div className="text-center text-muted fs-12 py-2">No viewers found</div>
                                    )}
                                </div>
                            </div>
                        </Col>
                        <Col md={6}>
                            <label className="form-label fw-semibold fs-13 text-muted">Due Date</label>

                            <input
                                type="date"
                                className="form-control fs-13"
                                value={form.deadlineDate}
                                min={today()}
                                onChange={e => set("deadlineDate", e.target.value)}
                            />
                        </Col>
                        <Col md={6}>
                            <label className="form-label fw-semibold fs-13 text-muted">Status</label>
                            <Select options={STATUS_OPTIONS} value={form.status} onChange={(v: any) => set("status", v)} classNamePrefix="react-select" />
                        </Col>
                        <Col md={6}>
                            <label className="form-label fw-semibold fs-13 text-muted">Sub Category</label>
                            <input className="form-control fs-13" placeholder="e.g. Manual Typing" value={form.subCategory} onChange={e => set("subCategory", e.target.value)} />
                        </Col>
                        <Col md={12}>
                            <label className="form-label fw-semibold fs-13 text-muted">Details</label>
                            <textarea className="form-control fs-13" rows={3} value={form.details} onChange={e => set("details", e.target.value)} />
                        </Col>
                        <Col md={6}>
                            <label className="form-label fw-semibold fs-13 text-muted">Select Type</label>
                            <Select options={SELECT_TYPE_OPTIONS} value={form.selectType} onChange={(v: any) => set("selectType", v)} placeholder="-- Select Option --" isClearable classNamePrefix="react-select" />
                        </Col>
                        {isNumber && (
                            <Col md={6}>
                                <label className="form-label fw-semibold fs-13 text-muted">Numbers (optional)</label>
                                <input type="number" className="form-control fs-13" value={form.numbers} onChange={e => set("numbers", e.target.value)} />
                            </Col>
                        )}
                        {isPercentage && (
                            <Col md={6}>
                                <label className="form-label fw-semibold fs-13 text-muted">Select Percentage</label>
                                <Select options={PERCENTAGE_OPTIONS} value={form.percentage} onChange={(v: any) => set("percentage", v)} placeholder="-- Select Percentage --" isClearable classNamePrefix="react-select" />
                            </Col>
                        )}
                        <Col md={6}>
                            <label className="form-label fw-semibold fs-13 text-muted">Start Date</label>
                            <input type="date" className="form-control fs-13" value={form.startDate} min={new Date().toISOString().slice(0, 10)} onChange={e => set("startDate", e.target.value)} />
                        </Col>
                        <Col md={6}>
                            <label className="form-label fw-semibold fs-13 text-muted">
                                Expected Date of Completion
                            </label>
                            <input
                                type="date"
                                className="form-control fs-13"
                                value={form.expectedCompletion}
                                min={(() => {
                                    const today = new Date(Date.now())
                                        .toISOString()
                                        .slice(0, 10)

                                    if (!form.startDate) return today

                                    return form.startDate > today ? form.startDate : today
                                })()}
                                max={form.deadlineDate || undefined}
                                onChange={e => set("expectedCompletion", e.target.value)}
                            />
                        </Col>
                        {form.status?.value === "Pending" && (
                            <Col md={12}>
                                <label className="form-label fw-semibold fs-13 text-muted">Justify with comments (in case of pending)</label>
                                <textarea className="form-control fs-13" rows={3} value={form.justification} onChange={e => set("justification", e.target.value)} />
                            </Col>
                        )}
                    </Row>
                )}
            </ModalBody>
            <ModalFooter className="p-3 border-top bg-white">
                <Button color="light" onClick={toggle} className="btn-light px-4 fw-semibold fs-13">Close</Button>
                {!isEdit && (
                    <Button color="success" onClick={handleSaveDraft} className="px-4 fw-semibold fs-13">Save as Draft</Button>
                )}
                <Button color="primary" onClick={handleSubmit} className="px-4 fw-semibold fs-13">
                    {isEdit ? "Update" : "Submit"}
                </Button>
            </ModalFooter>
        </Modal>
    );
};

export default TaskModal;