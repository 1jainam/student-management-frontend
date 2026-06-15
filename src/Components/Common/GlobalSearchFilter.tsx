import React, { useState, useEffect } from 'react';
import {
    Col,
    Row,
    Button,
    UncontrolledDropdown,
    DropdownToggle,
    DropdownItem,
    DropdownMenu,
    Input,
    Spinner,
    Label,
} from "reactstrap";
import { apiClient } from 'helpers/api_helper';
import { Link } from "react-router-dom";
import Flatpickr from "react-flatpickr";
import Select from "react-select";
import Slider from "rc-slider";
import "rc-slider/assets/index.css";
import moment from 'moment';
import DateTimePicker from 'react-flatpickr';

interface PaymentGlobalFilterProps {
    gateway: any;
    setGateway: (value: any) => void;
    paymentMode: any;
    setPaymentMode: (value: any) => void;
    dateRange: string;
    setDateRange: (value: string) => void;
    paymentStatus: any;
    setPaymentStatus: (value: any) => void;
    feesOption: any;
    setFeesOption: (value: any) => void;
}
interface PDCGlobalFilterProps {
    gateway: any;
    setGateway: (value: any) => void;
    paymentMode: any;
    setPaymentMode: (value: any) => void;
    dateRange: string;
    setDateRange: (value: string) => void;
    paymentStatus: any;
    setPaymentStatus: (value: any) => void;
    feesOption: any;
    setFeesOption: (value: any) => void;
}
interface TrainingListGlobalFilterProps {
    filterStatus: any;
    setFilterStatus: (value: any) => void;
    filterCategory: any;
    setFilterCategory: (value: any) => void;
    filterTrainingLevel: any;
    setFilterTrainingLevel: (value: any) => void;
    categoryOptions: { value: string; label: string }[];
    trainingLevelOptions: { value: string; label: string }[];
}

interface TicketGlobalFilterProps {
    ticketStatus: any,
    setTicketStatus: (value: any) => void;
    ticketPriority: any,
    setTicketPriority: (value: any) => void,
    ticketAssignedto: any,
    setTicketAssignedTo: (value: any) => void,
    AssignedToOptions: any,
    dateRange: any
    setDateRange: (value: any) => void,
}


const ProductsGlobalFilter = () => {
    return (
        <React.Fragment>
            <div className="col-sm-auto ms-auto">
                <div>
                    <Link
                        to="/apps-ecommerce-add-product"
                        className="btn btn-success"
                    >
                        <i className="ri-add-line align-bottom me-1"></i> Add
                        Product
                    </Link>
                </div>
            </div>
        </React.Fragment>
    );
};
const CustomersGlobalFilter = () => {
    const [customerStatus, setcustomerStatus] = useState(null);

    function handlecustomerStatus(customerStatus: any) {
        setcustomerStatus(customerStatus);
    }

    const customerstatus = [
        {
            options: [
                { label: "Status", value: "Status" },
                { label: "All", value: "All" },
                { label: "Active", value: "Active" },
                { label: "Block", value: "Block" },
            ],
        },
    ];
    return (
        <React.Fragment>
            <Col xl={7}>
                <Row className="g-3">
                    <Col sm={4}>
                        <div className="">
                            <Flatpickr
                                className="form-control"
                                id="datepicker-publish-input"
                                placeholder="Select a date"
                                options={{
                                    altInput: true,
                                    altFormat: "F j, Y",
                                    mode: "multiple",
                                    dateFormat: "d.m.y",
                                }}
                            />
                        </div>
                    </Col>

                    <Col sm={4}>
                        <div>
                            <Select
                                value={customerStatus}
                                onChange={(e: any) => {
                                    handlecustomerStatus(e);
                                }}
                                options={customerstatus}
                                name="choices-single-default"
                                id="idStatus"
                            ></Select>
                        </div>
                    </Col>

                    <Col sm={4}>
                        <div>
                            <button
                                type="button"
                                className="btn btn-primary w-100"
                            >
                                {" "}
                                <i className="ri-equalizer-fill me-2 align-bottom"></i>
                                Filters
                            </button>
                        </div>
                    </Col>
                </Row>
            </Col>
        </React.Fragment>
    );
};

const OrderGlobalFilter = () => {
    const [orderStatus, setorderStatus] = useState<any>([]);
    const [orderPayement, setorderPayement] = useState<any>(null);

    function handleorderStatus(orderstatus: any) {
        setorderStatus(orderstatus);
    }

    function handleorderPayement(orderPayement: any) {
        setorderPayement(orderPayement);
    }

    const orderstatus: any = [
        {
            options: [
                { label: "Status", value: "Status" },
                { label: "All", value: "All" },
                { label: "Pending", value: "Pending" },
                { label: "Inprogress", value: "Inprogress" },
                { label: "Cancelled", value: "Cancelled" },
                { label: "Pickups", value: "Pickups" },
                { label: "Returns", value: "Returns" },
                { label: "Delivered", value: "Delivered" },
            ],
        },
    ];

    const orderpayement = [
        {
            options: [
                { label: "Select Payment", value: "Select Payment" },
                { label: "All", value: "All" },
                { label: "Mastercard", value: "Mastercard" },
                { label: "Paypal", value: "Paypal" },
                { label: "Visa", value: "Visa" },
                { label: "COD", value: "COD" },
            ],
        },
    ];
    return (
        <React.Fragment>
            <Col sm={6} className="col-xxl-2">
                <div>
                    <Flatpickr
                        className="form-control"
                        id="datepicker-publish-input"
                        placeholder="Select a date"
                        options={{
                            altInput: true,
                            altFormat: "F j, Y",
                            mode: "multiple",
                            dateFormat: "d.m.y",
                        }}
                    />
                </div>
            </Col>

            <Col sm={4} className="col-xxl-2">
                <div>
                    <Select
                        value={orderStatus}
                        onChange={handleorderStatus}
                        options={orderstatus}
                        name="choices-single-default"
                        id="idStatus"
                    ></Select>
                </div>
            </Col>

            <Col sm={4} className="col-xxl-2">
                <div>
                    <Select
                        value={orderPayement}
                        onChange={handleorderPayement}
                        options={orderpayement}
                        name="choices-payment-default"
                        id="idPayment"
                    ></Select>
                </div>
            </Col>

            <Col sm={4} className="col-xxl-1">
                <div>
                    <button type="button" className="btn btn-primary w-100">
                        {" "}
                        <i className="ri-equalizer-fill me-1 align-bottom"></i>
                        Filters
                    </button>
                </div>
            </Col>
        </React.Fragment>
    );
};

const PaymentGlobalFilter = ({
    gateway,
    setGateway,
    paymentMode,
    setPaymentMode,
    dateRange,
    feesOption,
    setFeesOption,
    setDateRange,
    paymentStatus,
    setPaymentStatus
}: PaymentGlobalFilterProps) => {

    const paymentStatusOptions: any = [
        {
            options: [
                { label: "Approved", value: "Approved" },
                { label: "Pending", value: "Pending" },
                { label: "Rejected", value: "Rejected" },
            ]
        }
    ]
    const gatewayOptions: any = [
        {
            options: [
                { label: "All", value: "All" },
                { label: "CcAvenue", value: "CcAvenue" },
                { label: "HDFC", value: "HDFC" },
                { label: "RazorPay", value: "RazorPay" },
                { label: "PayU", value: "PayU" },
            ]
        }
    ]

    const paymentModeOptions: any = [
        {
            options: [
                { label: "All", value: "All" },
                { label: "Cheque/DD", value: "Cheque/DD" },
                { label: "NEFT", value: "NEFT" },
                { label: "Online", value: "Online" },
                { label: "Bank Desposit", value: "Bank Desposit" },
                { label: "Cash", value: "Cash" },
            ]
        }
    ]

    const feesOptions: any = [
        {
            options: [
                { label: "Course Fees", value: "1" },
                { label: "Re Exam Fees", value: "2" },
                { label: "Re Evalution Fees", value: "3" },
            ]
        }
    ]

    function handlePaymentStatus(paymentStatus: any) {
        setPaymentStatus(paymentStatus)
    }

    function handleGateway(gateway: any) {
        setGateway(gateway)
    }

    function handlePaymentMode(paymentMode: any) {
        setPaymentMode(paymentMode)
    }

    function handleFeesOptions(feesOption: any) {
        setFeesOption(feesOption)
    }

    return (
        <React.Fragment>
            <div className='d-grid gap-3 '>
                <div>
                    <Label className='Semibold'>Dates</Label>
                    <Flatpickr
                        className="form-control"
                        id="datepicker-publish-input"
                        placeholder={dateRange ? dateRange : "Select date range"}
                        options={{
                            maxDate: new Date(),
                            altInput: true,
                            altFormat: "F j, Y",
                            mode: "range",
                            dateFormat: "d-m-Y",
                            closeOnSelect: false,   // 🔥 important
                        }}
                        onChange={(dates: Date[], dateStr, instance) => {
                            if (dates.length === 2) {
                                const start = moment(dates[0]).format("YYYY-MM-DD");
                                const end = moment(dates[1]).format("YYYY-MM-DD");
                                setDateRange(`${start} to ${end}`);

                                // close manually after 2 dates selected
                                instance.close();
                            }
                        }}
                        onClose={(dates: Date[]) => {
                            // If user selects only 1 date
                            if (dates.length === 1) {
                                const single = moment(dates[0]).format("YYYY-MM-DD");
                                setDateRange(`${single} to ${single}`);
                            }
                        }}
                    />

                </div>
                <div>
                    <Label className='fw-semibold'>Payment Status</Label>
                    <Select
                        placeholder="Status"
                        value={paymentStatus}
                        onChange={handlePaymentStatus}
                        options={paymentStatusOptions}
                        name="choices-single-default"
                        id="idStatus"
                    ></Select>
                </div>
                <div>
                    <Label className='fw-semibold'>Payment Gateway</Label>
                    <Select
                        placeholder="Gateway"
                        value={gateway}
                        onChange={handleGateway}
                        options={gatewayOptions}
                        name="choices-single-default"
                        id="idGateway"
                    ></Select>
                </div>
                <div>
                    <Label className='fw-semibold'>Payment Mode</Label>
                    <Select
                        placeholder="Payment Mode"
                        value={paymentMode}
                        onChange={handlePaymentMode}
                        options={paymentModeOptions}
                        name="choices-single-default"
                        id="idPaymentMode"
                    ></Select>
                </div>
                <div>
                    <Label className='fw-semibold'>Fees Type</Label>
                    <Select
                        placeholder="Fees Type"
                        value={feesOption}
                        onChange={handleFeesOptions}
                        options={feesOptions}
                        name="feesOption"
                        id="idFeesOption"
                    ></Select>
                </div>
            </div>
        </React.Fragment>
    )

}

const ContactsGlobalFilter = () => {
    const [sortBy, setSortBy] = useState<any>(null);

    function handleSortBy(selectedOption: any) {
        setSortBy(selectedOption);
    }

    const sortOptions = [
        {
            options: [
                { label: 'Owner', value: 'Owner' },
                { label: 'Company', value: 'Company' },
                { label: 'Location', value: 'Location' }
            ]
        }
    ];

    return (
        <React.Fragment>
            <div className="col-md-auto ms-auto">
                <div className="d-flex align-items-center gap-2">
                    <span className="text-muted">Sort by: </span>
                    <Select
                        className="mb-0"
                        value={sortBy}
                        onChange={handleSortBy}
                        options={sortOptions}
                        id="choices-single-default"
                    />
                </div>
            </div>
        </React.Fragment>
    );
};

const FacultyAssessmentGlobalFilter = ({
    subjectName, setSubjectName,
    showCompleted, setShowCompleted,
}: any) => {
    return (
        <React.Fragment>
            <div className="mb-3">
                <Label className="fw-semibold fs-13">Subject Name</Label>
                <Input
                    type="text"
                    className="form-control fs-13"
                    value={subjectName}
                    onChange={(e: any) => setSubjectName(e.target.value)}
                    placeholder="Enter subject name"
                />
            </div>
            <div className="mb-3 d-flex align-items-center gap-2">
                <Input
                    type="checkbox"
                    id="showCompleted"
                    checked={showCompleted}
                    onChange={(e: any) => setShowCompleted(e.target.checked)}
                    style={{ width: 16, height: 16, cursor: "pointer" }}
                />
                <Label htmlFor="showCompleted" className="mb-0 fs-13 fw-medium" style={{ cursor: "pointer" }}>
                    Show Completed Assessments
                </Label>
            </div>
        </React.Fragment>
    );
};


// ─── Task List Global Filter ──────────────────────────────────────────────────
export const ListTaskGlobalFilter = ({
    filterUser, setFilterUser,
    filterStatus, setFilterStatus,
    selfTask, setSelfTask,
    updatedDate, setUpdatedDate,
    createdDate, setCreatedDate,
    userOptions = [],
}: any) => {

    const statusOptions = [
        { label: "Pending", value: "Pending" },
        { label: "Ongoing", value: "Ongoing" },
        { label: "Completed", value: "Completed" },
    ];
    return (
        <>
            <div className="mb-3">
                <Label className="fw-medium">Select User</Label>
                <Select
                    value={filterUser}
                    onChange={(val: any) => setFilterUser(val)}
                    options={userOptions}
                    placeholder="Select User"
                    isClearable
                    isSearchable
                />
            </div>

            <div className="mb-3">
                <Label className="fw-medium">Select Status</Label>
                <Select
                    value={filterStatus}
                    onChange={(val: any) => setFilterStatus(val)}
                    options={statusOptions}
                    placeholder="Select Status"
                    isClearable
                />
            </div>

            <div className='mb-3'>
                <Label className="fw-medium">Select Update At</Label>
                <DateTimePicker
                    value={updatedDate}
                    className='form-control'
                    options={{
                        mode: "range",
                        maxDate: "today"
                    }}
                    onClose={setUpdatedDate}
                />
            </div>
            <div className='mb-3'>
                <Label className="fw-medium">Select Created At</Label>
                <DateTimePicker
                    value={createdDate}
                    className='form-control'
                    options={{
                        mode: "range",
                        maxDate: "today"
                    }}
                    onClose={setCreatedDate}
                />
            </div>

            <div className="mb-3">
                <div className="form-check">
                    <input
                        type="checkbox"
                        className="form-check-input"
                        id="selfTask"
                        checked={selfTask}
                        onChange={e => setSelfTask(e.target.checked)}
                    />
                    <label className="form-check-label fw-medium" htmlFor="selfTask">
                        Self Task
                    </label>
                </div>
            </div>
        </>
    );
};
const CompaniesGlobalFilter = () => {
    const [sortBy, setsortBy] = useState("Owner");

    function handlesortBy(sortBy: any) {
        setsortBy(sortBy);
    }

    const sortbyname: any = [
        {
            options: [
                { label: "Owner", value: "Owner" },
                { label: "Company", value: "Company" },
                { label: "Location", value: "Location" },
            ],
        },
    ];
    return (
        <React.Fragment>
            <div className="col-md-auto ms-auto">
                <div className="d-flex align-items-center gap-2">
                    <span className="text-muted">Sort by: </span>
                    <Select
                        className="mb-0"
                        value={sortBy}
                        onChange={handlesortBy}
                        options={sortbyname}
                        id="choices-single-default"
                    ></Select>
                </div>
            </div>
        </React.Fragment>
    );
};

const CryptoOrdersGlobalFilter = () => {
    return (
        <React.Fragment>
            <Col xl={2} md={6}>
                <div className="input-group">
                    <span className="input-group-text" id="basic-addon1"><i className="ri-calendar-2-line"></i></span>
                    <Flatpickr
                        placeholder="Select date"
                        className="form-control"
                        options={{
                            mode: "range",
                            dateFormat: "d M, Y"
                        }}
                    />
                </div>
            </Col>
            <Col xl={2} md={4}>
                <select className="form-control" data-choices data-choices-search-false name="choices-single-default"
                    id="choices-single-default">
                    <option defaultValue="all">Select Type</option>
                    <option value="Buy">Sell</option>
                    <option value="Sell">Buy</option>
                </select>
            </Col>
            <Col xl={2} md={4}>
                <select className="form-control" data-choices data-choices-search-false name="choices-single-default2"
                    id="choices-single-default2">
                    <option defaultValue="all">Select Status</option>
                    <option value="Successful">Successful</option>
                    <option value="Cancelled">Cancelled</option>
                    <option value="Pending">Pending</option>
                </select>
            </Col>
            <Col xl={1} md={4}>
                <button className="btn btn-success w-100">Filters</button>
            </Col>
        </React.Fragment>
    );
};

const InvoiceListGlobalSearch = () => {
    const [isStatus, setisStatus] = useState(null);


    function handleisStatus(isStatus: any) {
        setisStatus(isStatus);
    }

    const allstatus = [
        {
            options: [
                { label: "Status", value: "Status" },
                { label: "All", value: "All" },
                { label: "Unpaid", value: "Unpaid" },
                { label: "Paid", value: "Paid" },
                { label: "Cancel", value: "Cancel" },
                { label: "Refund", value: "Refund" },
            ],
        },
    ];
    return (
        <React.Fragment>
            <Col sm={4} xxl={3}>
                <Flatpickr
                    className="form-control bg-light border-light"
                    id="datepicker-publish-input"
                    placeholder="Select a date"
                    options={{
                        altInput: true,
                        altFormat: "F j, Y",
                        mode: "multiple",
                        dateFormat: "d.m.y",
                    }}
                />
            </Col>

            <Col sm={4} xxl={3}>
                <div className="input-light">
                    <Select
                        value={isStatus}
                        onChange={handleisStatus}
                        options={allstatus}
                        name="choices-single-default"
                        id="idStatus"
                    ></Select>
                </div>
            </Col>

            <Col sm={4} xxl={1}>
                <Button color="primary" className="w-100">
                    <i className="ri-equalizer-fill me-1 align-bottom"></i>{" "}
                    Filters
                </Button>
            </Col>

        </React.Fragment>
    );
};

const TicketsListGlobalFilter = ({
    ticketStatus,
    setTicketStatus,
    ticketPriority,
    setTicketPriority,
    ticketAssignedto,
    setTicketAssignedTo,
    AssignedToOptions,
    setDateRange,
    dateRange,
}: TicketGlobalFilterProps) => {
    const StatusOptions: any = [
        {
            options: [
                { label: "Pending", value: "Pending" },
                { label: "Reject", value: "Reject" },
                { label: "Duplicate", value: "Duplicate" },
                { label: "Irrelevant", value: "Irrelevant" },
                { label: "In Progress", value: "In Progress" },
                { label: "Completed", value: "Completed" },
            ]
        }
    ]

    const PriorityOptions: any = [
        {
            options: [
                { label: "Low", value: "Low" },
                { label: "Medium", value: "Medium" },
                { label: "High", value: "High" },
            ]
        }
    ]



    function handleTicketStatus(status: any) {
        setTicketStatus(status);
    }

    function handleTicketPriority(priority: any) {
        setTicketPriority(priority);
    }

    function handleTicketAssignedto(assignedto: any) {
        setTicketAssignedTo(assignedto)
    }

    return (
        <React.Fragment>
            <div className='d-grid gap-3'>
                <div>
                    <Label className='fw-semibold'>Date</Label>
                    <Flatpickr
                        className="form-control"
                        placeholder={dateRange ? dateRange : "Select date range"}
                        options={{
                            // maxDate: new Date(),
                            maxDate: 'today',
                            mode: "range",
                            dateFormat: "d M, Y",
                            closeOnSelect: false
                        }}
                        onChange={(dates: Date[], dateStr, instance) => {
                            if (dates.length === 2) {
                                const start = moment(dates[0]).format("YYYY-MM-DD");
                                const end = moment(dates[1]).format("YYYY-MM-DD");
                                setDateRange(`${start} to ${end}`);

                                // close manually after 2 dates selected
                                instance.close();
                            }
                        }}
                        onClose={(dates: Date[]) => {
                            // If user selects only 1 date
                            if (dates.length === 1) {
                                const single = moment(dates[0]).format("YYYY-MM-DD");
                                setDateRange(`${single} to ${single}`);
                            }
                        }}
                    />
                </div>
                <div>
                    <label className='fw-semibold'>Status</label>
                    <Select
                        placeholder="Status"
                        value={ticketStatus}
                        onChange={handleTicketStatus}
                        options={StatusOptions}
                    ></Select>
                </div>
                <div>
                    <label className='fw-semibold'>Assigned To</label>
                    <Select
                        placeholder="Assigned To"
                        value={ticketAssignedto}
                        onChange={handleTicketAssignedto}
                        options={AssignedToOptions}
                    ></Select>
                </div>
                <div>
                    <label className='fw-semibold'>Priority</label>
                    <Select
                        placeholder="Priority"
                        value={ticketPriority}
                        onChange={handleTicketPriority}
                        options={PriorityOptions}
                    ></Select>
                </div>
            </div>
        </React.Fragment>
    );
};

export const WelcomeCallGlobalFilter = ({ status, setStatus }: any) => {
    const StatusOptions = [{
        options: [
            { label: "Completed", value: "Completed" },
            { label: "Pending", value: "Pending" },
            { label: "CallBack", value: "Call Back" },
            { label: "Ringing", value: "Ringing" },
            {label:"Pending Modification", value:"Pending Modification"},
        ]
    }]

    function handleCallStatus(status: any) {
        setStatus(status)
    }
    return (
        <React.Fragment>
            <div className='d-grid gap-3'>
                <div>
                    <Label className='fw-semibold'>Status</Label>
                    <Select
                        options={StatusOptions}
                        value={status}
                        onChange={handleCallStatus}
                    ></Select>
                </div>
            </div>
        </React.Fragment>
    )
}


export const ClaimGlobalFilter = ({ claimType, setClaimType, claimTypeOptions }: any) => {

    const ClaimOptions = [
        {
            options: claimTypeOptions || []
        }
    ];
    console.log("i am here", claimTypeOptions)
    function handleClaimTypeChange(selectedOption: any) {

        setClaimType(selectedOption);
    };

    return (
        <React.Fragment>
            <div className='d-grid gap-3'>
                <div>
                    <label className='fw-semibold'>Claim Type</label>
                    <Select
                        placeholder="Select Request Type"
                        value={claimType}
                        onChange={handleClaimTypeChange}
                        options={ClaimOptions}
                        isClearable={true}
                        classNamePrefix="select"
                    />
                </div>
            </div>
        </React.Fragment>
    );
};


export const ProfileApprovalGlobalFilter = ({
    selectedTeamMember,
    setSelectedTeamMember,
    teamMembers
}: any) => {

    // Format team members for react-select
    const TeamOptions = [
        {
            options: (teamMembers || []).map((m: any) => ({
                label: `${m.FirstName} ${m.LastName}`,
                value: m.UserId
            }))
        }
    ];

    return (
        <React.Fragment>
            <div className='d-grid gap-3'>
                <div>
                    <label className='fw-semibold'>Claimed By</label>
                    <Select
                        placeholder="Select Team Member"
                        value={selectedTeamMember}
                        onChange={(option: any) => setSelectedTeamMember(option)}
                        options={TeamOptions}
                        isClearable={true}
                        classNamePrefix="select"
                    />
                </div>
            </div>
        </React.Fragment>
    );
};

// export const PaymentRemindersGlobalFilter = ({
//     claimedBy, setClaimedBy,
//     fromDate, setFromDate,
//     toDate, setToDate,
// }: any) => {
//     const [salesUsers, setSalesUsers] = useState<{ value: string; label: string }[]>([]);
//     const [loadingUsers, setLoadingUsers] = useState(false);

//     useEffect(() => {
//         setLoadingUsers(true);
//         apiClient.get("/getsalesUser", {})
//             .then((res: any) => {
//                 const users = res?.data?.User || [];
//                 setSalesUsers(
//                     users.map((u: any) => ({
//                         value: String(u.UserId ?? u.Id ?? u.id),
//                         label: `${u.FirstName ?? ""} ${u.LastName ?? ""}`.trim() || u.Name || u.name,
//                     }))
//                 );
//             })
//             .catch(() => {})
//             .finally(() => setLoadingUsers(false));
//     }, []);

//     return (
//         <React.Fragment>
//             <div className="d-grid gap-3">


//                 <div>
//                     <Label className="fw-semibold">Reminder Sent On</Label>
//                     <div className="d-grid gap-2">
//                         <div>
//                             <Label className="fs-12 text-muted mb-1">From</Label>
//                             <Input
//                                 type="date"
//                                 className="fs-13"
//                                 value={fromDate}
//                                 onChange={(e: any) => setFromDate(e.target.value)}
//                             />
//                         </div>
//                         <div>
//                             <Label className="fs-12 text-muted mb-1">To</Label>
//                             <Input
//                                 type="date"
//                                 className="fs-13"
//                                 value={toDate}
//                                 onChange={(e: any) => setToDate(e.target.value)}
//                             />
//                         </div>
//                     </div>
//                 </div>

//                 {/* Claimed By — single select */}
//                 <div>
//                     <Label className="fw-semibold">Claimed By</Label>
//                     <Select
//                         placeholder={loadingUsers ? "Loading..." : "Select"}
//                         isLoading={loadingUsers}
//                         options={salesUsers}
//                         value={salesUsers.find(u => u.value === claimedBy) || null}
//                         onChange={(opt: any) => setClaimedBy(opt?.value || "")}
//                         isClearable
//                         isSearchable
//                         classNamePrefix="select"
//                     />
//                 </div>

//             </div>
//         </React.Fragment>
//     );
// };
export const PaymentRemindersGlobalFilter = ({
    claimedBy, setClaimedBy,
    dateRange, setDateRange,   // ← match what PaymentReminders.tsx passes
}: any) => {
    const [salesUsers, setSalesUsers] = useState<{ value: string; label: string }[]>([]);
    const [loadingUsers, setLoadingUsers] = useState(false);

    useEffect(() => {
        setLoadingUsers(true);
        apiClient.get("/getsalesUser", {})
            .then((res: any) => {
                const users = res?.data?.User || [];
                setSalesUsers(
                    users.map((u: any) => ({
                        value: String(u.UserId ?? u.Id ?? u.id),
                        label: `${u.FirstName ?? ""} ${u.LastName ?? ""}`.trim() || u.Name || u.name,
                    }))
                );
            })
            .catch(() => { })
            .finally(() => setLoadingUsers(false));
    }, []);

    return (
        <React.Fragment>
            <div className="d-grid gap-3">

                <div>
                    <Label className="fw-semibold">Reminder Sent On</Label>
                    <Flatpickr
                        className="form-control fs-13"
                        placeholder={dateRange || "Select date range"}
                        value={dateRange
                            ? dateRange.split(" to ").map((d: string) => new Date(d))
                            : []
                        }
                        options={{
                            maxDate: new Date(),
                            mode: "range",
                            dateFormat: "Y-m-d",
                            altInput: true,
                            altFormat: "d M Y",
                            closeOnSelect: false,
                        }}
                        onChange={(dates: Date[]) => {
                            if (dates.length === 2) {
                                const start = moment(dates[0]).format("YYYY-MM-DD");
                                const end = moment(dates[1]).format("YYYY-MM-DD");
                                setDateRange(`${start} to ${end}`);
                            }
                        }}
                        onClose={(dates: Date[]) => {
                            if (dates.length === 1) {
                                const single = moment(dates[0]).format("YYYY-MM-DD");
                                setDateRange(`${single} to ${single}`);
                            }
                        }}
                    />
                    {/* Clear button */}
                    {dateRange && (
                        <button
                            type="button"
                            className="btn btn-link btn-sm p-0 mt-1 text-danger"
                            onClick={() => setDateRange("")}
                        >
                            <i className="ri-close-line me-1" />Clear date
                        </button>
                    )}
                </div>

                <div>
                    <Label className="fw-semibold">Claimed By</Label>
                    <Select
                        placeholder={loadingUsers ? "Loading..." : "Select"}
                        isLoading={loadingUsers}
                        options={salesUsers}
                        value={salesUsers.find(u => u.value === claimedBy) || null}
                        onChange={(opt: any) => setClaimedBy(opt?.value || "")}
                        isClearable
                        isSearchable
                        classNamePrefix="select"
                    />
                </div>

            </div>
        </React.Fragment>
    );
};
export const ProjectListGlobalFilter = ({
    courses,
    selectedCourse,
    setSelectedCourse,
    subjects,
    selectedSubject,
    setSelectedSubject
}: any) => {

    // Format Courses for react-select
    const courseOptions = (courses || []).map((c: any) => ({
        label: c.CourseTitle || c.label, // handles both raw API data or pre-formatted
        value: c.CourseId || c.value
    }));

    // Format Subjects for react-select
    const subjectOptions = (subjects || []).map((s: any) => ({
        label: s.SubjectTitle || s.label,
        value: s.SubjectId || s.value
    }));

    return (
        <React.Fragment>
            <div className='d-grid gap-3'>
                {/* Course Filter */}
                <div>
                    <label className='fw-semibold'>Course</label>
                    <Select
                        placeholder="Select Course"
                        value={selectedCourse}
                        onChange={(option: any) => setSelectedCourse(option)}
                        options={courseOptions}
                        isClearable={true}
                        classNamePrefix="select"
                    />
                </div>

                {/* Subject Filter */}
                <div>
                    <label className='fw-semibold'>Subject</label>
                    <Select
                        placeholder="Select Subject"
                        value={selectedSubject}
                        onChange={(option: any) => setSelectedSubject(option)}
                        options={subjectOptions}
                        isClearable={true}
                        isDisabled={!selectedCourse}
                        classNamePrefix="select"
                    />
                </div>
            </div>
        </React.Fragment>
    );
};
export const CourseWiseCandidateGlobalFilter = ({
    selectedCourseType,
    setSelectedCourseType,
    yearRangeFrom,
    setYearRangeFrom,
    yearRangeTo,
    setYearRangeTo,
    selectedPaymentCompleted,
    setSelectedPaymentCompleted,
    selectedCourseCompleted,
    setSelectedCourseCompleted,
    selectedStatus,
    setSelectedStatus,


}: any) => {
    const COURSE_TYPE_OPTIONS = [
        { value: "1", label: "EduQual" },
        { value: "15", label: "Gujarat University" },
        { value: "9", label: "Other" },
    ];

    const YES_NO_OPTIONS = [
        { value: "1", label: "Yes" },
        { value: "0", label: "No" },
    ];

    const STATUS_OPTIONS = [
        { value: "1", label: "Active" },
        { value: "0", label: "Inactive" },
    ];
    return (
        <React.Fragment>
            <div className="d-grid gap-3">

                {/* Course Type */}
                <div>
                    <label className="fw-semibold">Course Type</label>
                    <Select
                        placeholder="Please Select"
                        value={selectedCourseType}
                        onChange={(option: any) => setSelectedCourseType(option)}
                        options={COURSE_TYPE_OPTIONS}
                        isClearable
                        classNamePrefix="select"
                    />
                </div>

                {/* Month Year From - To */}
                <div>
                    <label className="fw-semibold">Month Year From - To</label>
                    <div className="d-flex gap-2">
                        <Flatpickr
                            className="form-control fs-13"
                            autoComplete="off"
                            value={yearRangeFrom}
                            onChange={([date]: any) =>
                                setYearRangeFrom(date ? date.toISOString().split("T")[0] : "")
                            }
                            options={{ dateFormat: "Y-m-d", allowInput: true }}
                            placeholder="From"
                        />
                        <Flatpickr
                            className="form-control fs-13"
                            autoComplete="off"
                            value={yearRangeTo}
                            onChange={([date]: any) =>
                                setYearRangeTo(date ? date.toISOString().split("T")[0] : "")
                            }
                            options={{ dateFormat: "Y-m-d", allowInput: true }}
                            placeholder="To"
                        />
                    </div>
                </div>

                {/* Payment Completed */}
                <div>
                    <label className="fw-semibold">Payment Completed</label>
                    <Select
                        placeholder="Please Select"
                        value={selectedPaymentCompleted}
                        onChange={(option: any) => setSelectedPaymentCompleted(option)}
                        options={YES_NO_OPTIONS}
                        isClearable
                        classNamePrefix="select"
                    />
                </div>

                {/* Course Completed */}
                <div>
                    <label className="fw-semibold">Course Completed</label>
                    <Select
                        placeholder="Please Select"
                        value={selectedCourseCompleted}
                        onChange={(option: any) => setSelectedCourseCompleted(option)}
                        options={YES_NO_OPTIONS}
                        isClearable
                        classNamePrefix="select"
                    />
                </div>

                {/* Status */}
                <div>
                    <label className="fw-semibold">Status</label>
                    <Select
                        placeholder="Please Select"
                        value={selectedStatus}
                        onChange={(option: any) => setSelectedStatus(option)}
                        options={STATUS_OPTIONS}
                        isClearable
                        classNamePrefix="select"
                    />
                </div>

            </div>
        </React.Fragment>
    );
};
export const ExtraCourseWiseCandidateGlobalFilter = ({
    yearRangeFrom,
    setYearRangeFrom,
    yearRangeTo,
    setYearRangeTo,
    selectedPaymentCompleted,
    setSelectedPaymentCompleted,
    selectedCourseCompleted,
    setSelectedCourseCompleted,
    selectedStatus,
    setSelectedStatus,


}: any) => {
    const COURSE_TYPE_OPTIONS = [
        { value: "1", label: "EduQual" },
        { value: "15", label: "Gujarat University" },
        { value: "9", label: "Other" },
    ];

    const YES_NO_OPTIONS = [
        { value: "1", label: "Yes" },
        { value: "0", label: "No" },
    ];

    const STATUS_OPTIONS = [
        { value: "1", label: "Active" },
        { value: "0", label: "Inactive" },
    ];
    return (
        <React.Fragment>
            <div className="d-grid gap-3">

                {/* Month Year From - To */}
                <div>
                    <label className="fw-semibold">Month Year From - To</label>
                    <div className="d-flex gap-2">
                        <Flatpickr
                            className="form-control fs-13"
                            autoComplete="off"
                            value={yearRangeFrom}
                            onChange={([date]: any) =>
                                setYearRangeFrom(date ? date.toISOString().split("T")[0] : "")
                            }
                            options={{ dateFormat: "Y-m-d", allowInput: true }}
                            placeholder="From"
                        />
                        <Flatpickr
                            className="form-control fs-13"
                            autoComplete="off"
                            value={yearRangeTo}
                            onChange={([date]: any) =>
                                setYearRangeTo(date ? date.toISOString().split("T")[0] : "")
                            }
                            options={{ dateFormat: "Y-m-d", allowInput: true }}
                            placeholder="To"
                        />
                    </div>
                </div>

                {/* Payment Completed */}
                <div>
                    <label className="fw-semibold">Payment Completed</label>
                    <Select
                        placeholder="Please Select"
                        value={selectedPaymentCompleted}
                        onChange={(option: any) => setSelectedPaymentCompleted(option)}
                        options={YES_NO_OPTIONS}
                        isClearable
                        classNamePrefix="select"
                    />
                </div>

                {/* Course Completed */}
                <div>
                    <label className="fw-semibold">Course Completed</label>
                    <Select
                        placeholder="Please Select"
                        value={selectedCourseCompleted}
                        onChange={(option: any) => setSelectedCourseCompleted(option)}
                        options={YES_NO_OPTIONS}
                        isClearable
                        classNamePrefix="select"
                    />
                </div>

                {/* Status */}
                <div>
                    <label className="fw-semibold">Status</label>
                    <Select
                        placeholder="Please Select"
                        value={selectedStatus}
                        onChange={(option: any) => setSelectedStatus(option)}
                        options={STATUS_OPTIONS}
                        isClearable
                        classNamePrefix="select"
                    />
                </div>

            </div>
        </React.Fragment>
    );
};
export const ProjectSubmissionGlobalFilter = ({
    selectedCourse,
    setSelectedCourse,
    selectedSubject,
    setSelectedSubject,
    assessmentStatus,
    setAssessmentStatus,
    examinationYear,
    setExaminationYear,
    examinationMonth,
    setExaminationMonth,
    pendingAllocation,
    setPendingAllocation,
    assignedTo,
    setAssignedTo,
    courseOptions,
    subjectOptions,
    teamMemberOptions,
    onCourseChange,
}: any) => {

    const statusOptions = [
        { value: "0", label: "Pending" },
        { value: "1", label: "Completed (Publish Completed)" },
        { value: "2", label: "Completed (Publish Pending)" }
    ];

    const monthOptions = [
        { value: "01", label: "January" }, { value: "03", label: "March" },
        { value: "06", label: "June" }, { value: "09", label: "September" },
        { value: "10", label: "October" }, { value: "11", label: "November" },
        { value: "12", label: "December" }
    ];

    const currentYearNum = new Date().getFullYear();
    const yearOptions = [
        { value: (currentYearNum - 1).toString(), label: (currentYearNum - 1).toString() },
        { value: currentYearNum.toString(), label: currentYearNum.toString() },
        { value: (currentYearNum + 1).toString(), label: (currentYearNum + 1).toString() },
    ];

    return (
        <React.Fragment>
            <div className="d-grid gap-3">
                <div>
                    <label className="fw-semibold">Course</label>
                    <Select
                        placeholder="Select Course"
                        value={selectedCourse}
                        onChange={(opt: any) => onCourseChange ? onCourseChange(opt) : setSelectedCourse(opt)}
                        options={courseOptions || []}
                        isClearable
                        classNamePrefix="select"
                    />
                </div>

                <div>
                    <label className="fw-semibold">Subject</label>
                    <Select
                        placeholder="Select Subject"
                        value={selectedSubject}
                        onChange={(opt: any) => setSelectedSubject(opt)}
                        options={subjectOptions || []}
                        isClearable
                        isDisabled={!selectedCourse}
                        classNamePrefix="select"
                    />
                </div>

                <div>
                    <label className="fw-semibold">Assessment Status</label>
                    <Select
                        placeholder="Select Status"
                        value={assessmentStatus}
                        onChange={(opt: any) => setAssessmentStatus(opt)}
                        options={statusOptions}
                        isClearable
                        classNamePrefix="select"
                    />
                </div>

                <div className="d-flex gap-2">
                    <div className="flex-grow-1">
                        <label className="fw-semibold">Exam Year</label>
                        <Select
                            placeholder="Year"
                            value={examinationYear}
                            onChange={(opt: any) => setExaminationYear(opt)}
                            options={yearOptions}
                            isClearable
                            classNamePrefix="select"
                        />
                    </div>
                    <div className="flex-grow-1">
                        <label className="fw-semibold">Exam Month</label>
                        <Select
                            placeholder="Month"
                            value={examinationMonth}
                            onChange={(opt: any) => setExaminationMonth(opt)}
                            options={monthOptions}
                            isClearable
                            classNamePrefix="select"
                        />
                    </div>
                </div>

                <div>
                    <label className="fw-semibold">Assigned To</label>
                    <Select
                        placeholder="Select Team Member"
                        value={assignedTo}
                        onChange={(opt: any) => setAssignedTo(opt)}
                        options={teamMemberOptions || []}
                        isClearable
                        classNamePrefix="select"
                    />
                </div>

                <div className="form-check form-switch d-flex align-items-center gap-2 mb-0">
                    <input
                        className="form-check-input"
                        type="checkbox"
                        checked={pendingAllocation === 1}
                        onChange={(e) => setPendingAllocation(e.target.checked ? 1 : 0)}
                    />
                    <label className="form-check-label fw-semibold mb-0">
                        Pending Allocation
                    </label>
                </div>
            </div>
        </React.Fragment>
    );
};

export const TrainingListGlobalFilter = ({
    filterStatus,
    setFilterStatus,
    filterCategory,
    setFilterCategory,
    filterTrainingLevel,
    setFilterTrainingLevel,
    categoryOptions,
    trainingLevelOptions,
}: TrainingListGlobalFilterProps) => {

    return (
        <React.Fragment>
            <div className="d-grid gap-3">

                <div>
                    <Label className="fw-semibold">Category</Label>
                    <Select
                        placeholder="All"
                        value={filterCategory}
                        onChange={setFilterCategory}
                        options={categoryOptions}
                        isClearable
                        classNamePrefix="select"
                    />
                </div>
                <div>
                    <Label className="fw-semibold">Training Level</Label>
                    <Select
                        placeholder="Please Select"
                        value={filterTrainingLevel}
                        onChange={setFilterTrainingLevel}
                        options={trainingLevelOptions}
                        isClearable
                        classNamePrefix="select"
                    />
                </div>
            </div>
        </React.Fragment>
    );
};
export const ListCourseGlobalFilter = ({
    selectedCategory,
    setSelectedCategory,
    selectedCourseType,
    setSelectedCourseType,
    selectedMainCourseType,
    setSelectedMainCourseType,
    status,
    setStatus,
    categoryOptions,
    courseTypeOptions,
    mainCourseTypeOptions,
}: any) => {
    return (
        <React.Fragment>
            <div className="d-grid gap-3">

                <div>
                    <label className="fw-semibold">Category</label>
                    <select
                        className="form-select"
                        value={selectedCategory || ""}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                    >
                        <option value="">Select Category</option>
                        {categoryOptions?.map((parent: any) => (
                            <optgroup key={parent.CategoryId} label={parent.Category}>
                                {parent.children?.map((child: any) => (
                                    <option key={child.CategoryId} value={child.CategoryId}>
                                        {child.Category}
                                    </option>
                                ))}
                            </optgroup>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="fw-semibold">Course Type</label>
                    <Select
                        placeholder="Select Course Type"
                        value={selectedCourseType}
                        onChange={(opt: any) => setSelectedCourseType(opt)}
                        options={courseTypeOptions || []}
                        isClearable
                        classNamePrefix="select"
                    />
                </div>

                <div>
                    <label className="fw-semibold">Main Course Type</label>
                    <Select
                        placeholder="Select Main Course Type"
                        value={selectedMainCourseType}
                        onChange={(opt: any) => setSelectedMainCourseType(opt)}
                        options={mainCourseTypeOptions || []}
                        isClearable
                        classNamePrefix="select"
                    />
                </div>

                <div>
                    <label className="fw-semibold d-block mb-2">Status</label>
                    <div className="d-flex gap-4">
                        <div className="form-check">
                            <input
                                className="form-check-input"
                                type="radio"
                                name="courseStatus"
                                id="statusPublished"
                                value="1"
                                checked={status === "1"}
                                onChange={(e) => setStatus(e.target.value)}
                            />
                            <label className="form-check-label" htmlFor="statusPublished">
                                Published
                            </label>
                        </div>
                        <div className="form-check">
                            <input
                                className="form-check-input"
                                type="radio"
                                name="courseStatus"
                                id="statusUnpublished"
                                value="0"
                                checked={status === "0"}
                                onChange={(e) => setStatus(e.target.value)}
                            />
                            <label className="form-check-label" htmlFor="statusUnpublished">
                                Unpublished
                            </label>
                        </div>
                        {status !== "" && (
                            <button
                                className="btn btn-link p-0 text-muted fs-12"
                                onClick={() => setStatus("")}
                            >
                                Clear
                            </button>
                        )}
                    </div>
                </div>

            </div>
        </React.Fragment>
    );
};
export const QuestionBankGlobalFilter = ({
    courses,
    selectedCourse,
    setSelectedCourse,
    subjects,
    selectedSubject,
    setSelectedSubject,
}: any) => {
    return (
        <React.Fragment>
            <div className="d-grid gap-3">
                <div>
                    <label className="fw-semibold">Course</label>
                    <Select
                        placeholder="Select Course"
                        value={selectedCourse}
                        onChange={(option: any) => setSelectedCourse(option)}
                        options={courses}
                        isClearable={true}
                        classNamePrefix="select"
                    />
                </div>
                <div>
                    <label className="fw-semibold">Subject</label>
                    <Select
                        placeholder="Select Subject"
                        value={selectedSubject}
                        onChange={(option: any) => setSelectedSubject(option)}
                        options={subjects}
                        isClearable={true}
                        isDisabled={!selectedCourse}
                        classNamePrefix="select"
                    />
                </div>
            </div>
        </React.Fragment>
    );
};
export const EguruskoolGlobalFilter = ({
    courses,
    selectedCourse,
    setSelectedCourse,
    selectedFreePaid,
    setSelectedFreePaid,
    selectedStatus,
    setSelectedStatus,
}: any) => {
    const freePaidOptions = [
        { value: "Free", label: "Free" },
        { value: "Paid", label: "Paid" },
    ];

    const statusOptions = [
        { value: "Completed", label: "Completed" },
        { value: "Incomplete", label: "Incomplete" },
    ];

    return (
        <React.Fragment>
            <div className="d-grid gap-3">
                <div>
                    <label className="fw-semibold">Course</label>
                    <Select
                        placeholder="Select Course"
                        value={selectedCourse}
                        onChange={(option: any) => setSelectedCourse(option)}
                        options={courses}
                        isClearable={true}
                        classNamePrefix="select"
                    />
                </div>
                <div>
                    <label className="fw-semibold">Free/Paid</label>
                    <Select
                        placeholder="Select Free/Paid"
                        value={selectedFreePaid}
                        onChange={(option: any) => setSelectedFreePaid(option)}
                        options={freePaidOptions}
                        isClearable={true}
                        classNamePrefix="select"
                    />
                </div>
                <div>
                    <label className="fw-semibold">Completed/Incomplete</label>
                    <Select
                        placeholder="Select Status"
                        value={selectedStatus}
                        onChange={(option: any) => setSelectedStatus(option)}
                        options={statusOptions}
                        isClearable={true}
                        classNamePrefix="select"
                    />
                </div>
            </div>
        </React.Fragment>
    );
};
export const RevenueReportGlobalFilter = ({
    enrollmentDateFrom, setEnrollmentDateFrom,
    enrollmentDateTo, setEnrollmentDateTo,
    enrollmentFrom,
    setEnrollmentFrom,
    enrollmentTo,
    setEnrollmentTo,
    saleFrom,
    setSaleFrom,
    saleTo,
    setSaleTo,
    sortBy,
    setSortBy,
    manager,
    setManager,
    managerOptions
}: any) => {

    return (
        <div className="d-flex flex-column gap-3">

            {/* Date Range */}
            <div>
                <label className="form-label">Select Date</label>
                <div className="d-flex gap-2">
                    <Flatpickr
                        className="form-control fs-13"
                        autoComplete="off"
                        value={enrollmentDateFrom}
                        onChange={([date]: any) =>
                            setEnrollmentDateFrom(date ? date.toISOString().split("T")[0] : "")
                        }
                        options={{ dateFormat: "Y-m-d", allowInput: true }}
                        placeholder="From"
                    />
                    <Flatpickr
                        className="form-control fs-13"
                        autoComplete="off"
                        value={enrollmentDateTo}
                        onChange={([date]: any) =>
                            setEnrollmentDateTo(date ? date.toISOString().split("T")[0] : "")
                        }
                        options={{ dateFormat: "Y-m-d", allowInput: true }}
                        placeholder="To"
                    />
                </div>
            </div>

            {/* Enrollment Month */}
            <div>
                <label className="form-label">Enrollment Month</label>
                <div className="d-flex gap-2">
                    <input type="month" className="form-control"
                        value={enrollmentFrom || ""}
                        onChange={(e) => setEnrollmentFrom(e.target.value)}
                    />
                    <input type="month" className="form-control"
                        value={enrollmentTo || ""}
                        onChange={(e) => setEnrollmentTo(e.target.value)}
                    />
                </div>
            </div>

            {/* Sale Month */}
            <div>
                <label className="form-label">Sale Month</label>
                <div className="d-flex gap-2">
                    <input type="month" className="form-control"
                        value={saleFrom || ""}
                        onChange={(e) => setSaleFrom(e.target.value)}
                    />
                    <input type="month" className="form-control"
                        value={saleTo || ""}
                        onChange={(e) => setSaleTo(e.target.value)}
                    />
                </div>
            </div>

            {/* Sort */}
            <div>
                <label className="form-label">Sort By</label>
                <select
                    className="form-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                >

                    <option value="c.Email-ASC">Email (ASC)</option>
                    <option value="c.Email-DESC">Email (DESC)</option>

                    <option value="p.DueDate-ASC">Due Date (ASC)</option>
                    <option value="p.DueDate-DESC">Due Date (DESC)</option>

                    <option value="p.PaymentDate-ASC">Payment Date (ASC)</option>
                    <option value="p.PaymentDate-DESC">Payment Date (DESC)</option>

                    <option value="e.EnrollmentDate-ASC">Enrollment Date (ASC)</option>
                    <option value="e.EnrollmentDate-DESC">Enrollment Date (DESC)</option>
                </select>
            </div>

            {/* Manager */}
           <div>
  <label className="form-label">Manager</label>
  <select
    className="form-select"
    value={manager}
    onChange={(e) => setManager(e.target.value)}
  >
    <option value="">Select</option>

    <option value="14">Ashwin Tiwari</option>
    <option value="19">Dolly Surana</option>
    <option value="3">Kesha Khatiwala</option>
    <option value="22">Prashant Lakhani</option>
    <option value="18">Shweta Rajguru</option>
    <option value="179">Varsha Vadhavani</option>
  </select>
</div>

        </div>
    );
};
export const EduQualLRFGlobalFilter = ({
    enrollmentNo, setEnrollmentNo,
    enrollmentDateFrom, setEnrollmentDateFrom,
    enrollmentDateTo, setEnrollmentDateTo,
    selectedCountry, setSelectedCountry,
    excludeCountry, setExcludeCountry,
    countryOptions, countryLoading,
    edulkulSubmitted, seteduQualSubmitted,
    enrollmentGenerated, setEnrollmentGenerated,
    profileApproved, setProfileApproved,
    paymentDateFrom, setPaymentDateFrom,
    paymentDateTo, setPaymentDateTo,
    saleMonthFrom, setSaleMonthFrom,
    saleMonthTo, setSaleMonthTo,
    examFilter, setExamFilter,
    feesPaidMin, setFeesPaidMin,
    feesPaidMax, setFeesPaidMax,
    scholarshipMin, setScholarshipMin,
    scholarshipMax, setScholarshipMax,
    totalFeesMin, setTotalFeesMin,
    totalFeesMax, setTotalFeesMax,
}: any) => {
    return (
        <div className="d-flex flex-column gap-3">

            <div>
                <Label className="fs-12 text-muted">Enrollment No</Label>
                <Input
                    type="text"
                    className="fs-13"
                    value={enrollmentNo}
                    autoComplete="off"
                    name="ENO"
                    id="ENO"
                    onChange={(e: any) => setEnrollmentNo(e.target.value)}
                />
            </div>

            <div>
                <Label className="fs-12 text-muted">Enrollment Date</Label>
                <div className="d-flex gap-2">
                    <Flatpickr
                        className="form-control fs-13"
                        autoComplete="off"
                        value={enrollmentDateFrom}
                        onChange={([date]: any) =>
                            setEnrollmentDateFrom(date ? date.toISOString().split("T")[0] : "")
                        }
                        options={{ dateFormat: "Y-m-d", allowInput: true }}
                        placeholder="From"
                    />
                    <Flatpickr
                        className="form-control fs-13"
                        autoComplete="off"
                        value={enrollmentDateTo}
                        onChange={([date]: any) =>
                            setEnrollmentDateTo(date ? date.toISOString().split("T")[0] : "")
                        }
                        options={{ dateFormat: "Y-m-d", allowInput: true }}
                        placeholder="To"
                    />
                </div>
            </div>

            <div>
                <Label className="fs-12 text-muted">By Country</Label>
                <Select
                    isMulti
                    isLoading={countryLoading}
                    options={countryOptions}
                    value={selectedCountry}
                    onChange={(val: any) => setSelectedCountry(val || [])}
                    placeholder="Select..."
                    styles={{ control: (b: any) => ({ ...b, fontSize: 13 }) }}
                    classNamePrefix="select2-selection"
                />
            </div>

            <div>
                <Label className="fs-12 text-muted">Exclude Country</Label>
                <Select
                    isMulti
                    isLoading={countryLoading}
                    options={countryOptions}
                    value={excludeCountry}
                    onChange={(val: any) => setExcludeCountry(val || [])}
                    placeholder="Select..."
                    styles={{ control: (b: any) => ({ ...b, fontSize: 13 }) }}
                    classNamePrefix="select2-selection"
                />
            </div>

            <div>
                <Label className="fs-12 text-muted">Previously eduQual Submitted</Label>
                <Input type="select" className="fs-13" value={edulkulSubmitted}
                    onChange={(e: any) => seteduQualSubmitted(e.target.value)}>
                    <option value="">All</option>
                    <option value="0">Not Submitted</option>
                    <option value="1">Pending</option>
                    <option value="2">Submitted</option>
                </Input>
            </div>

            <div>
                <Label className="fs-12 text-muted">Enrollment Generated</Label>
                <Input type="select" className="fs-13" value={enrollmentGenerated}
                    onChange={(e: any) => setEnrollmentGenerated(e.target.value)}>
                    <option value="">All</option>
                    <option value="0">No</option>
                    <option value="1">Yes</option>

                </Input>
            </div>

            <div>
                <Label className="fs-12 text-muted">Profile Approved Status</Label>
                <Input type="select" className="fs-13" value={profileApproved}
                    onChange={(e: any) => setProfileApproved(e.target.value)}>
                    <option value="">All</option>
                    <option value="On Hold">On Hold</option>
                    <option value="Approved">Approved</option>
                    <option value="Pending">Pending</option>
                    <option value="Rejected">Rejected</option>
                </Input>
            </div>

            <div>
                <Label className="fs-12 text-muted">Payment Date</Label>
                <div className="d-flex gap-2">
                    <Flatpickr
                        className="form-control fs-13"
                        value={paymentDateFrom}
                        autoComplete="off"
                        onChange={([date]: any) =>
                            setPaymentDateFrom(date ? date.toLocaleDateString("en-GB") : "")
                        }
                        options={{ dateFormat: "d/m/Y", allowInput: true }}
                        placeholder="From"
                    />
                    <Flatpickr
                        className="form-control fs-13"
                        value={paymentDateTo}
                        autoComplete="off"
                        onChange={([date]: any) =>
                            setPaymentDateTo(date ? date.toLocaleDateString("en-GB") : "")
                        }
                        options={{ dateFormat: "d/m/Y", allowInput: true }}
                        placeholder="To"
                    />
                </div>
            </div>
            <div>
                <Label className="fs-12 text-muted">SaleMonth Date</Label>
                <div className="d-flex gap-2">
                    <Flatpickr
                        className="form-control fs-13"
                        value={saleMonthFrom}
                        autoComplete="off"
                        onChange={([date]: any) =>
                            setSaleMonthFrom(date ? date.toLocaleDateString("en-GB") : "")
                        }
                        options={{ dateFormat: "d/m/Y", allowInput: true }}
                        placeholder="From"
                    />
                    <Flatpickr
                        className="form-control fs-13"
                        value={saleMonthTo}
                        autoComplete="off"
                        onChange={([date]: any) =>
                            setSaleMonthTo(date ? date.toLocaleDateString("en-GB") : "")
                        }
                        options={{ dateFormat: "d/m/Y", allowInput: true }}
                        placeholder="To"
                    />
                </div>
            </div>
            <div>
                <Label className="fs-12 text-muted">Exam Filter</Label>
                <Input type="select" className="fs-13" value={examFilter}
                    onChange={(e: any) => setExamFilter(e.target.value)}>
                    <option value="">All</option>
                    <option value="1">Semester 1</option>
                    <option value="2">Semester 2</option>
                    <option value="3">Semester 3</option>
                    <option value="4">Semester 4</option>
                    <option value="5">Semester 5</option>
                    <option value="6">Semester 6</option>
                    <option value="7">Semester 7</option>
                    <option value="8">Semester 8</option>
                    <option value="9">Semester 9</option>
                    <option value="10">Semester 10</option>
                </Input>
            </div>


            <div>
                <Label className="fs-12 text-muted">Fees Paid</Label>
                <div className="text-warning fw-semibold fs-12 mb-2">{feesPaidMin}-{feesPaidMax}</div>
                <Slider
                    range
                    min={0} max={150000} step={1000}
                    value={[feesPaidMin, feesPaidMax]}
                    onChange={(val: any) => { setFeesPaidMin(val[0]); setFeesPaidMax(val[1]); }}
                />
            </div>


            <div>
                <Label className="fs-12 text-muted">Scholarship Given</Label>
                <div className="text-warning fw-semibold fs-12 mb-2">{scholarshipMin}-{scholarshipMax}</div>
                <Slider
                    range
                    min={0} max={150000} step={1000}
                    value={[scholarshipMin, scholarshipMax]}
                    onChange={(val: any) => { setScholarshipMin(val[0]); setScholarshipMax(val[1]); }}
                />
            </div>


            <div>
                <Label className="fs-12 text-muted">Total Fees</Label>
                <div className="text-warning fw-semibold fs-12 mb-2">{totalFeesMin}-{totalFeesMax}</div>
                <Slider
                    range
                    min={0} max={150000} step={1000}
                    value={[totalFeesMin, totalFeesMax]}
                    onChange={(val: any) => { setTotalFeesMin(val[0]); setTotalFeesMax(val[1]); }}
                />
            </div>

        </div>
    );
};
export const CandidateReportsGlobalFilter = ({
    enrollmentNo, setEnrollmentNo,
    enrollmentDateFrom, setEnrollmentDateFrom,
    enrollmentDateTo, setEnrollmentDateTo,
    selectedCountry, setSelectedCountry,
    countryOptions, countryLoading,
    courseOptions,
    selectedCourse, setSelectedCourse,
    claimedByOptions,
    selectedClaimedBy, setSelectedClaimedBy,
    edulkulSubmitted, seteduQualSubmitted,
    enrollmentGenerated, setEnrollmentGenerated,
    profileApproved, setProfileApproved,
    paymentDateFrom, setPaymentDateFrom,
    paymentDateTo, setPaymentDateTo,
    saleMonthFrom, setSaleMonthFrom,
    saleMonthTo, setSaleMonthTo,
    feesPaidMin, setFeesPaidMin,
    feesPaidMax, setFeesPaidMax,
    scholarshipMin, setScholarshipMin,
    scholarshipMax, setScholarshipMax,
    totalFeesMin, setTotalFeesMin,
    totalFeesMax, setTotalFeesMax,
}: any) => {
    return (
        <div className="d-flex flex-column gap-3">

            <div>
                <Label className="fs-12 text-muted">Enrollment No</Label>
                <Input
                    type="text"
                    className="fs-13"
                    value={enrollmentNo}
                    autoComplete="off"
                    name="ENO"
                    id="ENO"
                    onChange={(e: any) => setEnrollmentNo(e.target.value)}
                />
            </div>

            <div>
                <Label className="fs-12 text-muted">Enrollment Date</Label>
                <div className="d-flex gap-2">
                    <Flatpickr
                        className="form-control fs-13"
                        autoComplete="off"
                        value={enrollmentDateFrom}
                        onChange={([date]: any) =>
                            setEnrollmentDateFrom(date ? date.toISOString().split("T")[0] : "")
                        }
                        options={{ dateFormat: "Y-m-d", allowInput: true }}
                        placeholder="From"
                    />
                    <Flatpickr
                        className="form-control fs-13"
                        autoComplete="off"
                        value={enrollmentDateTo}
                        onChange={([date]: any) =>
                            setEnrollmentDateTo(date ? date.toISOString().split("T")[0] : "")
                        }
                        options={{ dateFormat: "Y-m-d", allowInput: true }}
                        placeholder="To"
                    />
                </div>
            </div>
            <div>
                <div>
                    <label className='fs-12 text-muted'>Claimed By</label>
                    <Select
                        value={selectedClaimedBy}
                        onChange={(option: any) => setSelectedClaimedBy(option)}
                        options={claimedByOptions}
                        isClearable
                    />
                </div>
            </div>
            <div>
                <label className="fs-12 text-muted">Course</label>
                <Select
                    value={selectedCourse}
                    onChange={(option: any) => setSelectedCourse(option)}
                    options={courseOptions}
                    isClearable
                />
            </div>

            <div>
                <Label className="fs-12 text-muted">By Country</Label>
                <Select
                    isMulti
                    isLoading={countryLoading}
                    options={countryOptions}
                    value={selectedCountry}
                    onChange={(val: any) => setSelectedCountry(val || [])}
                    placeholder="Select..."
                    styles={{ control: (b: any) => ({ ...b, fontSize: 13 }) }}
                    classNamePrefix="select2-selection"
                />
            </div>



            <div>
                <Label className="fs-12 text-muted">Type</Label>
                <Input type="select" className="fs-13" value={edulkulSubmitted}
                    onChange={(e: any) => seteduQualSubmitted(e.target.value)}>
                    <option value="">All</option>
                    <option value="0">Other</option>
                    <option value="1">EduQual</option>

                </Input>
            </div>

            <div>
                <Label className="fs-12 text-muted">Certificate Generated</Label>
                <Input type="select" className="fs-13" value={enrollmentGenerated}
                    onChange={(e: any) => setEnrollmentGenerated(e.target.value)}>
                    <option value="">All</option>
                    <option value="0">No</option>
                    <option value="1">Yes</option>

                </Input>
            </div>
            <div>
                <Label className="fs-12 text-muted">Enrollment Generated</Label>
                <Input type="select" className="fs-13" value={enrollmentGenerated}
                    onChange={(e: any) => setEnrollmentGenerated(e.target.value)}>
                    <option value="">All</option>
                    <option value="0">No</option>
                    <option value="1">Yes</option>

                </Input>
            </div>

            <div>
                <Label className="fs-12 text-muted">Profile Approved Status</Label>
                <Input type="select" className="fs-13" value={profileApproved}
                    onChange={(e: any) => setProfileApproved(e.target.value)}>
                    <option value="">All</option>
                    <option value="On Hold">On Hold</option>
                    <option value="Approved">Approved</option>
                    <option value="Pending">Pending</option>
                    <option value="Rejected">Rejected</option>
                </Input>
            </div>

            <div>
                <Label className="fs-12 text-muted">Profile Request Date</Label>
                <div className="d-flex gap-2">
                    <Flatpickr
                        className="form-control fs-13"
                        value={paymentDateFrom}
                        autoComplete="off"
                        onChange={([date]: any) =>
                            setPaymentDateFrom(date ? date.toLocaleDateString("en-GB") : "")
                        }
                        options={{ dateFormat: "d/m/Y", allowInput: true }}
                        placeholder="From"
                    />
                    <Flatpickr
                        className="form-control fs-13"
                        value={paymentDateTo}
                        autoComplete="off"
                        onChange={([date]: any) =>
                            setPaymentDateTo(date ? date.toLocaleDateString("en-GB") : "")
                        }
                        options={{ dateFormat: "d/m/Y", allowInput: true }}
                        placeholder="To"
                    />
                </div>
            </div>
            <div>
                <Label className="fs-12 text-muted">First Payment Date</Label>
                <div className="d-flex gap-2">
                    <Flatpickr
                        className="form-control fs-13"
                        value={saleMonthFrom}
                        autoComplete="off"
                        onChange={([date]: any) =>
                            setSaleMonthFrom(date ? date.toLocaleDateString("en-GB") : "")
                        }
                        options={{ dateFormat: "d/m/Y", allowInput: true }}
                        placeholder="From"
                    />
                    <Flatpickr
                        className="form-control fs-13"
                        value={saleMonthTo}
                        autoComplete="off"
                        onChange={([date]: any) =>
                            setSaleMonthTo(date ? date.toLocaleDateString("en-GB") : "")
                        }
                        options={{ dateFormat: "d/m/Y", allowInput: true }}
                        placeholder="To"
                    />
                </div>
            </div>

            <div>
                <Label className="fs-12 text-muted">Fees Paid</Label>
                <div className="text-warning fw-semibold fs-12 mb-2">{feesPaidMin}-{feesPaidMax}</div>
                <Slider
                    range
                    min={0} max={150000} step={1000}
                    value={[feesPaidMin, feesPaidMax]}
                    onChange={(val: any) => { setFeesPaidMin(val[0]); setFeesPaidMax(val[1]); }}
                />
            </div>


            <div>
                <Label className="fs-12 text-muted">Scholarship Given</Label>
                <div className="text-warning fw-semibold fs-12 mb-2">{scholarshipMin}-{scholarshipMax}</div>
                <Slider
                    range
                    min={0} max={150000} step={1000}
                    value={[scholarshipMin, scholarshipMax]}
                    onChange={(val: any) => { setScholarshipMin(val[0]); setScholarshipMax(val[1]); }}
                />
            </div>


            <div>
                <Label className="fs-12 text-muted">Total Fees</Label>
                <div className="text-warning fw-semibold fs-12 mb-2">{totalFeesMin}-{totalFeesMax}</div>
                <Slider
                    range
                    min={0} max={150000} step={1000}
                    value={[totalFeesMin, totalFeesMax]}
                    onChange={(val: any) => { setTotalFeesMin(val[0]); setTotalFeesMax(val[1]); }}
                />
            </div>

        </div>
    );
};
export const DropoutCandidateGlobalFilter = ({

    enrollmentDateFrom, setEnrollmentDateFrom,
    enrollmentDateTo, setEnrollmentDateTo,
    courseOptions,
    selectedCourse, setSelectedCourse,
    profileApproved, setProfileApproved,

}: any) => {
    return (
        <div className="d-flex flex-column gap-3">



            <div>
                <Label className="fs-12 text-muted">Course End Date</Label>
                <div className="d-flex gap-2">
                    <Flatpickr
                        className="form-control fs-13"
                        autoComplete="off"
                        value={enrollmentDateFrom}
                        onChange={([date]: any) =>
                            setEnrollmentDateFrom(date ? date.toISOString().split("T")[0] : "")
                        }
                        options={{ dateFormat: "Y-m-d", allowInput: true }}
                        placeholder="From"
                    />
                    <Flatpickr
                        className="form-control fs-13"
                        autoComplete="off"
                        value={enrollmentDateTo}
                        onChange={([date]: any) =>
                            setEnrollmentDateTo(date ? date.toISOString().split("T")[0] : "")
                        }
                        options={{ dateFormat: "Y-m-d", allowInput: true }}
                        placeholder="To"
                    />
                </div>
            </div>

            <div>
                <label className="fs-12 text-muted">Course</label>
                <Select
                    value={selectedCourse}
                    onChange={(option: any) => setSelectedCourse(option)}
                    options={courseOptions}
                    isClearable
                />
            </div>


            <div>
                <Label className="fs-12 text-muted">Status</Label>
                <Input type="select" className="fs-13" value={profileApproved}
                    onChange={(e: any) => setProfileApproved(e.target.value)}>
                    <option value="">All</option>
                    <option value="On Hold">On Hold</option>
                    <option value="On Going">On Going</option>
                    <option value="Dropout">Dropout</option>

                </Input>
            </div>


        </div>
    );
};
export const ExpiredEnrollmentCandidatesGlobalFilter = ({

    enrollmentDateFrom, setEnrollmentDateFrom,
    enrollmentDateTo, setEnrollmentDateTo,
    courseOptions,
    selectedCourse, setSelectedCourse,
    claimedByOptions,
    selectedClaimedBy, setSelectedClaimedBy,

}: any) => {
    return (
        <div className="d-flex flex-column gap-3">


            <div>
                <Label className="fs-12 text-muted">Enrollment Date</Label>
                <div className="d-flex gap-2">
                    <Flatpickr
                        className="form-control fs-13"
                        autoComplete="off"
                        value={enrollmentDateFrom}
                        onChange={([date]: any) =>
                            setEnrollmentDateFrom(date ? date.toISOString().split("T")[0] : "")
                        }
                        options={{ dateFormat: "Y-m-d", allowInput: true }}
                        placeholder="From"
                    />
                    <Flatpickr
                        className="form-control fs-13"
                        autoComplete="off"
                        value={enrollmentDateTo}
                        onChange={([date]: any) =>
                            setEnrollmentDateTo(date ? date.toISOString().split("T")[0] : "")
                        }
                        options={{ dateFormat: "Y-m-d", allowInput: true }}
                        placeholder="To"
                    />
                </div>
            </div>
            <div>
                <div>
                    <label className='fs-12 text-muted'>Claimed By</label>
                    <Select
                        value={selectedClaimedBy}
                        onChange={(option: any) => setSelectedClaimedBy(option)}
                        options={claimedByOptions}
                        isClearable
                    />
                </div>
            </div>
            <div>
                <label className="fs-12 text-muted">Course</label>
                <Select
                    value={selectedCourse}
                    onChange={(option: any) => setSelectedCourse(option)}
                    options={courseOptions}
                    isClearable
                />
            </div>



        </div>
    );
};
export const SubjectGlobalFilter = ({
    courseOptions,
    selectedCourse,
    setSelectedCourse,
}: any) => {
    return (
        <React.Fragment>
            <div className="d-grid gap-3">
                <div>
                    <label className="fw-semibold">Course</label>
                    <Select
                        placeholder="Select Course"
                        value={selectedCourse}
                        onChange={(opt: any) => setSelectedCourse(opt)}
                        options={courseOptions || []}
                        isClearable
                        classNamePrefix="select"
                    />
                </div>
            </div>
        </React.Fragment>
    );
};
export const ExamRequestGlobalFilter = ({
    claimedBy,
    setClaimedBy,
}: {
    claimedBy: any;
    setClaimedBy: (value: any) => void;
}) => {
    const [users, setUsers] = useState<any[]>([]);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response: any = await apiClient.get('/getReportingUser');
                setUsers(response?.data?.User || []);
            } catch (err) {
                console.error('Failed to fetch reporting users', err);
            }
        };
        fetchUsers();
    }, []);

    return (
        <React.Fragment>
            <div className="d-grid gap-3">
                <div>
                    <Label className="fw-semibold">Claimed By</Label>
                    <Select
                        classNamePrefix="react-select"
                        placeholder="Select User"
                        isClearable
                        isSearchable
                        value={
                            users.find((u: any) => u.UserId === claimedBy)
                                ? {
                                    value: claimedBy,
                                    label: `${users.find((u: any) => u.UserId === claimedBy)?.FirstName} ${users.find((u: any) => u.UserId === claimedBy)?.LastName}`,
                                }
                                : null
                        }
                        onChange={(option: any) => setClaimedBy(option?.value || "")}
                        options={users.map((u: any) => ({
                            value: u.UserId,
                            label: `${u.FirstName} ${u.LastName}`,
                        }))}
                    />
                </div>
            </div>
        </React.Fragment>
    );
};
export const UsersGlobalFilter = ({
    selectedRole,
    setSelectedRole,
    selectedBranch,
    setSelectedBranch,
    roleOptions,
    branchOptions,
}: any) => {
    return (
        <React.Fragment>
            <div className="d-grid gap-3">
                <div>
                    <label className="fw-semibold">Role</label>
                    <Select
                        placeholder="Select Role"
                        value={selectedRole}
                        onChange={(opt: any) => setSelectedRole(opt)}
                        options={roleOptions || []}
                        isClearable
                        isSearchable
                        classNamePrefix="select"
                    />
                </div>
                <div>
                    <label className="fw-semibold">Branch</label>
                    <Select
                        placeholder="Select Branch"
                        value={selectedBranch}
                        onChange={(opt: any) => setSelectedBranch(opt)}
                        options={branchOptions || []}
                        isClearable
                        isSearchable
                        classNamePrefix="select"
                    />
                </div>
            </div>
        </React.Fragment>
    );
};
export const MainLedgerGlobalFilter = ({
    setEnrollmentNo,
    enrollmentNo,
    status,
    setStatus,
    type,
    setType,
}: any) => {

    const statusOptions = [
        { label: "All" },
        { label: "Verified", value: "1" },
        { label: "Not Verified", value: "0" },
    ];

    const typeOptions = [
        { label: "All" },
        { label: "Imported", value: "1" },
        { label: "New", value: "0" },
    ];

    return (
        <React.Fragment>
            <div className="d-grid gap-3">

                {/* Enrollment No (keep input) */}
                <div>

                    <div>
                        <Label className="fw-semibold">Enrollment No</Label>
                        <Input
                            type="text"
                            className="fs-13"
                            value={enrollmentNo}
                            autoComplete="off"
                            name="ENO"
                            id="ENO"
                            onChange={(e: any) => setEnrollmentNo(e.target.value)}
                        />
                    </div>
                </div>

                {/* Status */}
                <div>
                    <label className="fw-semibold">Status</label>
                    <Select
                        placeholder="Select Status"
                        value={statusOptions.find(opt => opt.value === status) || null}
                        onChange={(opt: any) => setStatus(opt?.value || "")}
                        options={statusOptions}
                        isClearable
                        isSearchable
                        classNamePrefix="select"
                    />
                </div>

                {/* Type */}
                <div>
                    <label className="fw-semibold">Type</label>
                    <Select
                        placeholder="Select Type"
                        value={typeOptions.find(opt => opt.value === type) || null}
                        onChange={(opt: any) => setType(opt?.value || "")}
                        options={typeOptions}
                        isClearable
                        isSearchable
                        classNamePrefix="select"
                    />
                </div>

            </div>
        </React.Fragment>
    );
};
export const CrmLeadsGlobalFilter = ({
    countryOptions,
    userOptions,
    selectedCountry,
    setSelectedCountry,
    selectedClaimedBy,
    setSelectedClaimedBy,
    selectedSalesMonth,
    yearOptions,
    selectedSalesYear,
    setSelectedSalesYear,
    setSelectedSalesMonth,
    course,
    setCourse,
}: any) => {
    const monthOptions = [
        { value: "January", label: "January" },
        { value: "February", label: "February" },
        { value: "March", label: "March" },
        { value: "April", label: "April" },
        { value: "May", label: "May" },
        { value: "June", label: "June" },
        { value: "July", label: "July" },
        { value: "August", label: "August" },
        { value: "September", label: "September" },
        { value: "October", label: "October" },
        { value: "November", label: "November" },
        { value: "December", label: "December" },
    ];

    return (
        <React.Fragment>
            <div className="d-grid gap-3">

                <div>
                    <label className="fw-semibold">Country</label>
                    <Select
                        placeholder="Select Country"
                        value={selectedCountry}
                        onChange={(opt: any) => setSelectedCountry(opt)}
                        options={countryOptions || []}
                        isClearable
                        isSearchable
                        classNamePrefix="select"
                    />
                </div>

                <div>
                    <label className="fw-semibold">Claimed By</label>
                    <Select
                        placeholder="Select User"
                        value={selectedClaimedBy}
                        onChange={(opt: any) => setSelectedClaimedBy(opt)}
                        options={userOptions || []}
                        isClearable
                        isSearchable
                        classNamePrefix="select"
                    />
                </div>

                <div>
                    <label className="fw-semibold">Sales Month</label>
                    <Select
                        placeholder="Select Month"
                        value={selectedSalesMonth}
                        onChange={(opt: any) => setSelectedSalesMonth(opt)}
                        options={monthOptions}
                        isClearable
                        classNamePrefix="select"
                    />
                </div>

                <div>
                    <label className="fw-semibold">Sales Year</label>
                    <Select
                        placeholder="Select Year"
                        value={selectedSalesYear}
                        onChange={(opt: any) => setSelectedSalesYear(opt)}
                        options={yearOptions}
                        isClearable
                        classNamePrefix="select"
                    />
                </div>

                <div>
                    <label className="fw-semibold">Course</label>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Enter course name"
                        value={course || ""}
                        onChange={(e) => setCourse(e.target.value)}
                    />
                </div>

            </div>
        </React.Fragment>
    );
};
export const PDCGlobalFilter = ({
    gateway, setGateway,
    paymentMode, setPaymentMode,
    dateRange, setDateRange,
    paymentStatus, setPaymentStatus,
    feesOption, setFeesOption,
}: PDCGlobalFilterProps) => {

    const paymentStatusOptions: any = [
        {
            options: [
                { label: "Approved", value: "Approved" },
                { label: "Unpaid", value: "Unpaid" },
            ]
        }
    ]
    const gatewayOptions: any = [
        {
            options: [
                { label: "All", value: "All" },
                { label: "CcAvenue", value: "CcAvenue" },
                { label: "HDFC", value: "HDFC" },
                { label: "RazorPay", value: "RazorPay" },
                { label: "PayU", value: "PayU" },
            ]
        }
    ]

    const paymentModeOptions: any = [
        {
            options: [
                { label: "All", value: "All" },
                { label: "Cheque/DD", value: "Cheque/DD" },
                { label: "NEFT", value: "NEFT" },
                { label: "Online", value: "Online" },
                { label: "Bank Desposit", value: "Bank Desposit" },
                { label: "Cash", value: "Cash" },
            ]
        }
    ]

    const feesOptions: any = [
        {
            options: [
                { label: "Course Fees", value: "1" },
                { label: "Re Exam Fees", value: "2" },
                { label: "Re Evalution Fees", value: "3" },
            ]
        }
    ]

    function handlePaymentStatus(paymentStatus: any) {
        setPaymentStatus(paymentStatus)
    }

    function handleGateway(gateway: any) {
        setGateway(gateway)
    }

    function handlePaymentMode(paymentMode: any) {
        setPaymentMode(paymentMode)
    }

    function handleFeesOptions(feesOption: any) {
        setFeesOption(feesOption)
    }

    return (
        <React.Fragment>
            <div className='d-grid gap-3 '>
                <div>
                    <Label className='Semibold'>Dates</Label>
                    <Flatpickr
                        className="form-control"
                        id="datepicker-publish-input"
                        placeholder={dateRange ? dateRange : "Select date range"}
                        options={{
                            maxDate: new Date(),
                            altInput: true,
                            altFormat: "F j, Y",
                            mode: "range",
                            dateFormat: "d-m-Y",
                            closeOnSelect: false,
                        }}
                        onChange={(dates: Date[], dateStr, instance) => {
                            if (dates.length === 2) {
                                const start = moment(dates[0]).format("YYYY-MM-DD");
                                const end = moment(dates[1]).format("YYYY-MM-DD");
                                setDateRange(`${start} to ${end}`);


                                instance.close();
                            }
                        }}
                        onClose={(dates: Date[]) => {
                            if (dates.length === 1) {
                                const single = moment(dates[0]).format("YYYY-MM-DD");
                                setDateRange(`${single} to ${single}`);
                            }
                        }}
                    />

                </div>
                {/* <div>
                    <Label className='fw-semibold'>Payment Status</Label>
                    <Select
                        placeholder="Status"
                        value={paymentStatus}
                        onChange={handlePaymentStatus}
                        options={paymentStatusOptions}
                        name="choices-single-default"
                        id="idStatus"
                    ></Select>
                </div> */}
                <div>
                    <Label className='fw-semibold'>Payment Gateway</Label>
                    <Select
                        placeholder="Gateway"
                        value={gateway}
                        onChange={handleGateway}
                        options={gatewayOptions}
                        name="choices-single-default"
                        id="idGateway"
                    ></Select>
                </div>
                <div>
                    <Label className='fw-semibold'>Payment Mode</Label>
                    <Select
                        placeholder="Payment Mode"
                        value={paymentMode}
                        onChange={handlePaymentMode}
                        options={paymentModeOptions}
                        name="choices-single-default"
                        id="idPaymentMode"
                    ></Select>
                </div>
                {/* <div>
                    <Label className='fw-semibold'>Fees Type</Label>
                    <Select
                        placeholder="Fees Type"
                        value={feesOption}
                        onChange={handleFeesOptions}
                        options={feesOptions}
                        name="feesOption"
                        id="idFeesOption"
                    ></Select>
                </div> */}
            </div>
        </React.Fragment>
    )

}
const NFTRankingGlobalFilter = () => {
    return (
        <React.Fragment>
            <Col xxl={2} sm={4} className="ms-auto">
                <div>
                    <select className="form-control" data-choices data-choices-search-false name="choices-single-default" id="idStatus">
                        <option value="All Time" defaultValue="">All Time</option>
                        <option value="1 Day">1 Day</option>
                        <option value="7 Days">7 Days</option>
                        <option value="15 Days">15 Days</option>
                        <option value="1 Month">1 Month</option>
                        <option value="6 Month">6 Month</option>
                    </select>
                </div>
            </Col>
        </React.Fragment>
    );
};

const TaskListGlobalFilter = () => {
    return (
        <React.Fragment>
            <div className="col-xxl-3 col-sm-4">
                <Flatpickr
                    placeholder="Select date range"
                    className="form-control bg-light border-light"
                    options={{
                        mode: "range",
                        dateFormat: "d M, Y"
                    }}
                />
            </div>

            <div className="col-xxl-3 col-sm-4">
                <div className="input-light">
                    <select className="form-control" data-choices data-choices-search-false name="status" id="idStatus">
                        <option value="">Status</option>
                        <option defaultValue="all"  >All</option>
                        <option value="New">New</option>
                        <option value="Pending">Pending</option>
                        <option value="Inprogress">Inprogress</option>
                        <option value="Completed">Completed</option>
                    </select>
                </div>
            </div>
            <div className="col-xxl-1 col-sm-4">
                <button type="button" className="btn btn-primary w-100"> <i className="ri-equalizer-fill me-1 align-bottom"></i>
                    Filters
                </button>
            </div>
        </React.Fragment>
    );
};


const LeadsGlobalFilter = ({ onClickDelete }: any) => {
    return (
        <React.Fragment>
            <div className="col-sm-auto ms-auto">
                <div className="hstack gap-2">
                    <button className="btn btn-soft-danger" onClick={onClickDelete}
                    ><i className="ri-delete-bin-2-line"></i></button>
                    <button type="button" className="btn btn-info"
                    //  onClick={toggleInfo}
                    >
                        <i className="ri-filter-3-line align-bottom me-1"></i>{" "}
                        Fliters
                    </button>
                    <button
                        type="button"
                        className="btn btn-success add-btn"
                        id="create-btn"
                    // onClick={() => { setIsEdit(false); toggle(); }}
                    >
                        <i className="ri-add-line align-bottom me-1"></i> Add
                        Leads
                    </button>
                    <UncontrolledDropdown>
                        <DropdownToggle
                            className="btn btn-soft-info btn-icon fs-14"
                            type="button"
                            id="dropdownMenuButton1"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                        >
                            <i className="ri-settings-4-line"></i>
                        </DropdownToggle>
                        <DropdownMenu
                        >
                            <li>
                                <DropdownItem>
                                    Copy
                                </DropdownItem>
                            </li>
                            <li>
                                <DropdownItem>
                                    Move to pipline
                                </DropdownItem>
                            </li>
                            <li>
                                <DropdownItem>
                                    Add to exceptions
                                </DropdownItem>
                            </li>
                            <li>
                                <DropdownItem>
                                    Switch to common form view
                                </DropdownItem>
                            </li>
                            <li>
                                <DropdownItem>
                                    Reset form view to default
                                </DropdownItem>
                            </li>
                        </DropdownMenu>
                    </UncontrolledDropdown>
                </div>
            </div>
        </React.Fragment>
    );
};

export {
    ProductsGlobalFilter,
    PaymentGlobalFilter,
    CustomersGlobalFilter,
    OrderGlobalFilter,
    ContactsGlobalFilter,
    CompaniesGlobalFilter,
    CryptoOrdersGlobalFilter,
    InvoiceListGlobalSearch,
    TicketsListGlobalFilter,
    NFTRankingGlobalFilter,
    TaskListGlobalFilter,
    LeadsGlobalFilter,
    FacultyAssessmentGlobalFilter,

};