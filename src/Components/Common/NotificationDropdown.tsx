import React, { useMemo, useState } from 'react';
import { Col, Dropdown, DropdownMenu, DropdownToggle, Nav, NavItem, NavLink, Row, TabContent, TabPane } from 'reactstrap';
import { Link, useNavigate } from 'react-router-dom';
import classnames from 'classnames';
import { useAppDispatch, useAppSelector } from 'helpers/reduxHooks';
import { clearAllNotifications, markCandidateAsRead } from 'slices/chat/reducer';
import config from 'config';

//SimpleBar
import SimpleBar from "simplebar-react";

const NotificationDropdown = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const notifications = useAppSelector((state) => state.Chat.notifications || []);
    const unreadCount = useAppSelector((state) => Number(state.Chat.unreadCount) || 0);

    //Dropdown Toggle
    const [isNotificationDropdown, setIsNotificationDropdown] = useState<boolean>(false);
    const toggleNotificationDropdown = () => {
        setIsNotificationDropdown(!isNotificationDropdown);
    };

    //Tab 
    const [activeTab, setActiveTab] = useState('1');
    const toggleTab = (tab : any) => {
        if (activeTab !== tab) {
            setActiveTab(tab);
        }
    };

    const messageNotifications = useMemo(() => notifications, [notifications]);

    const handleOpenChat = (candidateId: number) => {
        dispatch(markCandidateAsRead(candidateId));
        setIsNotificationDropdown(false);
        navigate(`/apps-chat?candidate=${candidateId}`);
    };

    return (
        <React.Fragment>
            <Dropdown isOpen={isNotificationDropdown} toggle={toggleNotificationDropdown} className="topbar-head-dropdown ms-1 header-item">
                <DropdownToggle type="button" tag="button" className="btn btn-icon btn-topbar btn-ghost-secondary rounded-circle">
                    <i className='bx bx-bell fs-22'></i>
                    {unreadCount > 0 && (
                        <span className="position-absolute topbar-badge fs-10 translate-middle badge rounded-pill bg-danger">
                            {unreadCount > 99 ? '99+' : unreadCount}
                            <span className="visually-hidden">unread messages</span>
                        </span>
                    )}
                </DropdownToggle>
                <DropdownMenu className="dropdown-menu-lg dropdown-menu-end p-0">
                    <div className="dropdown-head bg-primary bg-pattern rounded-top">
                        <div className="p-3">
                            <Row className="align-items-center">
                                <Col>
                                    <h6 className="m-0 fs-16 fw-semibold text-white"> Notifications </h6>
                                </Col>
                                <div className="col-auto dropdown-tabs">
                                    <span className="badge bg-light-subtle fs-13 text-body"> {messageNotifications.length ? `${messageNotifications.length} New` : 'No New'}</span>
                                </div>
                            </Row>
                        </div>

                        <div className="px-2 pt-2">
                            <Nav className="nav-tabs dropdown-tabs nav-tabs-custom">
                                <NavItem>
                                    <NavLink
                                        href="#"
                                        className={classnames({ active: activeTab === '1' })}
                                        onClick={() => { toggleTab('1'); }}
                                    >
                                        All
                                    </NavLink>
                                </NavItem>
                                <NavItem>
                                    <NavLink
                                        href="#"
                                        className={classnames({ active: activeTab === '2' })}
                                        onClick={() => { toggleTab('2'); }}
                                    >
                                        Messages
                                    </NavLink>
                                </NavItem>
                                <NavItem>
                                    <NavLink
                                        href="#"
                                        className={classnames({ active: activeTab === '3' })}
                                        onClick={() => { toggleTab('3'); }}
                                    >
                                        Alerts
                                    </NavLink>
                                </NavItem>
                            </Nav>
                        </div>

                    </div>

                    <TabContent activeTab={activeTab}>
                        <TabPane tabId="1" className="py-2 ps-2">
                            <SimpleBar style={{ maxHeight: "300px" }} className="pe-2">
                                {/* DEBUG: Show what's in notifications */}
                                {/* {messageNotifications.length > 0 && (
                                    <div style={{ fontSize: '10px', padding: '8px', background: '#f0f0f0', margin: '8px', borderRadius: '4px', color: '#000' }}>
                                        <strong>Debug - {messageNotifications.length} notifications:</strong>
                                        {messageNotifications.map((item: any, idx: number) => (
                                            <div key={`debug-${idx}`} style={{ marginTop: '4px', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                                                [{idx}] id={item.id}, sender={item.senderName}, msg="{item.message}", sent={item.sentOn}
                                            </div>
                                        ))}
                                    </div>
                                )} */}
                                {messageNotifications.length === 0 ? (
                                    <div className="p-4 text-center text-muted">
                                        No new notifications
                                    </div>
                                ) : (
                                    messageNotifications.map((item: any) => (
                                        <div
                                            key={item.id}
                                            className="text-reset notification-item d-block dropdown-item position-relative"
                                            role="button"
                                            onClick={() => handleOpenChat(item.candidateId)}
                                        >
                                            <div className="d-flex">
                                                <div className="avatar-xs me-3">
                                                    {item.profilePic ? (
                                                        <img src={`${config.api.CANDIDATE_PROFILE_PIC_URL}${item.profilePic}`} className="me-3 rounded-circle avatar-xs" alt="user-pic" />
                                                    ) : (
                                                        <span className="avatar-title bg-danger-subtle text-danger rounded-circle fs-16">
                                                            <i className='bx bx-message-square-dots'></i>
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="flex-grow-1 overflow-hidden">
                                                    <Link to="#" className="stretched-link" onClick={(event) => event.preventDefault()}>
                                                        <h6 className="mt-0 mb-1 fs-13 fw-semibold text-truncate">{item.senderName}</h6>
                                                    </Link>
                                                    <div className="fs-13 text-muted">
                                                        <p className="mb-1 text-truncate">{item.message}</p>
                                                    </div>
                                                    <p className="mb-0 fs-11 fw-medium text-uppercase text-muted">
                                                        <span><i className="mdi mdi-clock-outline"></i> {item.sentOn}</span>
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                )}
                                {messageNotifications.length > 0 && (
                                    <div className="my-3 text-center">
                                        <button type="button" className="btn btn-soft-success waves-effect waves-light" onClick={() => dispatch(clearAllNotifications())}>
                                            Clear Notifications
                                        </button>
                                    </div>
                                )}
                            </SimpleBar>

                        </TabPane>

                        <TabPane tabId="2" className="py-2 ps-2">
                            <SimpleBar style={{ maxHeight: "300px" }} className="pe-2">
                                {messageNotifications.length === 0 ? (
                                    <div className="p-4 text-center text-muted">
                                        No new messages
                                    </div>
                                ) : (
                                    messageNotifications.map((item: any) => (
                                        <div key={`message-${item.id}`} className="text-reset notification-item d-block dropdown-item" onClick={() => handleOpenChat(item.candidateId)} role="button">
                                            <div className="d-flex">
                                                <div className="avatar-xs me-3">
                                                    <span className="avatar-title bg-danger-subtle text-danger rounded-circle fs-16">
                                                        <i className='bx bx-message-square-dots'></i>
                                                    </span>
                                                </div>
                                                <div className="flex-grow-1 overflow-hidden">
                                                    <h6 className="mt-0 mb-1 fs-13 fw-semibold text-truncate">{item.senderName}</h6>
                                                    <div className="fs-13 text-muted">
                                                        <p className="mb-1 text-truncate">{item.message}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </SimpleBar>
                        </TabPane>
                        <TabPane tabId="3" className="p-4">
                            <div className="text-center text-muted py-4">
                                {messageNotifications.length > 0 ? 'Message alerts are shown in the All and Messages tabs.' : 'No alerts available.'}
                            </div>
                        </TabPane>
                    </TabContent>
                </DropdownMenu>
            </Dropdown>
        </React.Fragment>
    );
};

export default NotificationDropdown;