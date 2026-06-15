import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Dropdown, DropdownItem, DropdownMenu, DropdownToggle } from 'reactstrap';
import { createSelector } from 'reselect';
import { useSelector } from 'react-redux';
import config from '../../config';
import { apiClient } from "helpers/api_helper";
import { useDispatch } from 'react-redux';
import { setUnreadCount } from 'slices/chat/reducer';


//import images
import avatar1 from "../../assets/images/users/BlankProfile.png";

const LOCK_BROADCAST_KEY = "lock_all_tabs_at";

const ProfileDropdown = () => {
    const location = useLocation();
     const dispatch = useDispatch<any>();

    const profiledropdownData = createSelector(
        (state: any) => state.Profile,
        (user) => user.user
    );
    // Inside your component
    const user = useSelector(profiledropdownData);
    console.log(user);
     const unreadCount = useSelector((state: any) => state.Chat.unreadCount);

    const [userName, setUserName] = useState("");
    const [founder, setFounder] = useState("");
    
    const [profilePhoto, setProfilePhoto] = useState(avatar1);

    const hydrateProfileData = () => {
        try {
            const localAuthUser = localStorage.getItem("authUser");
            const parsedUser = localAuthUser ? JSON.parse(localAuthUser) : null;

            const firstName = parsedUser?.FirstName || parsedUser?.firstName || "";
            const designation = parsedUser?.Designation || parsedUser?.designation || "";
            const photo = parsedUser?.Photos || parsedUser?.photos || "";

            setUserName(firstName || user?.Company || "User");
            setFounder(designation || "");
            setProfilePhoto(photo ? `${config.api.USER_PHOTO_URL}${photo}` : avatar1);
        } catch (error) {
            setUserName(user?.Company || "User");
            setFounder("");
            setProfilePhoto(avatar1);
        }
    };

 useEffect(() => {
  const accessToken = localStorage.getItem("accessToken");
  if (!accessToken) return;

  apiClient.get("/getUnreadMsgCount")
    .then((res) => {
      const unreadCount = Number(res?.data?.unread_msg ?? 0);
      dispatch(setUnreadCount(unreadCount));
      console.log(unreadCount);
      console.log(123);
    })
    .catch((err) => {
      console.error("Error fetching unread messages:", err);
    });
}, [dispatch]);  


    useEffect(() => {
        hydrateProfileData();
        const onStorage = (event: StorageEvent) => {
            if (event.key === "authUser" || event.key === "accessToken") {
                hydrateProfileData();
            }
        };
        window.addEventListener("storage", onStorage);
        return () => {
            window.removeEventListener("storage", onStorage);
        };
    }, [user]);
    //Dropdown Toggle
    const [isProfileDropdown, setIsProfileDropdown] = useState(false);
    const toggleProfileDropdown = () => {
        setIsProfileDropdown(!isProfileDropdown);
    };

    const setLockRedirectPath = () => {
        const currentPath = `${location.pathname}${location.search}${location.hash}`;
        sessionStorage.setItem("lock_redirect_path", currentPath);
        localStorage.setItem(LOCK_BROADCAST_KEY, Date.now().toString());
    };
    return (
        <React.Fragment>
            <Dropdown isOpen={isProfileDropdown} toggle={toggleProfileDropdown} className="ms-sm-3 header-item topbar-user">
                <DropdownToggle tag="button" type="button" className="btn">
                    <span className="d-flex align-items-center">
                        <img className="rounded-circle header-profile-user" src={profilePhoto}
                            alt="Header Avatar" />
                        <span className="text-start ms-xl-2">
                            <span className="d-none d-xl-inline-block ms-1 fw-medium user-name-text"> {userName || "User"}</span>
                            <span className="d-none d-xl-block ms-1 fs-12 text-muted user-name-sub-text">{founder}</span>
                        </span>
                    </span>
                </DropdownToggle>
                <DropdownMenu className="dropdown-menu-end">
                    <h6 className="dropdown-header">Welcome {userName}!</h6>
                    <DropdownItem className='p-0'>
                        <Link to="/pages-profile-settings" className="dropdown-item">
                            <i className="mdi mdi-account-circle text-muted fs-16 align-middle me-1"></i>
                            <span className="align-middle">Profile</span>
                        </Link>
                    </DropdownItem>
                    <DropdownItem className='p-0'>
                        <Link to="/apps-chat" className="dropdown-item">
                            <i className="mdi mdi-message-text-outline text-muted fs-16 align-middle me-1"></i>
                            <span className="align-middle">Messages</span>
                            {unreadCount > 0 && (
                                <span className="badge bg-danger rounded-pill ms-2" style={{ fontSize: 10 }}>
                                    {unreadCount}
                                </span>
                            )}
                        </Link>
                    </DropdownItem>
                    {/* <DropdownItem className='p-0'>
                        <Link to={"#"} className="dropdown-item">
                            <i className="mdi mdi-calendar-check-outline text-muted fs-16 align-middle me-1"></i> <span
                                className="align-middle">Taskboard</span>
                        </Link>
                    </DropdownItem> */}
                    {/* <DropdownItem className='p-0'>
                        <Link to="/pages-faqs" className="dropdown-item">
                            <i
                                className="mdi mdi-lifebuoy text-muted fs-16 align-middle me-1"></i> <span
                                    className="align-middle">Help</span>
                        </Link>
                    </DropdownItem> */}
                    <div className="dropdown-divider"></div>
                    {/* <DropdownItem className='p-0'>
                        <Link to="/pages-profile" className="dropdown-item">
                            <i
                                className="mdi mdi-wallet text-muted fs-16 align-middle me-1"></i> <span
                                    className="align-middle">Balance : <b>$5971.67</b></span>
                        </Link>
                    </DropdownItem > */}
                    {/* <DropdownItem className='p-0'>
                        <Link to="/pages-profile-settings" className="dropdown-item">
                            <span
                                className="badge bg-success-subtle text-success mt-1 float-end">New</span><i
                                    className="mdi mdi-cog-outline text-muted fs-16 align-middle me-1"></i> <span
                                        className="align-middle">Settings</span>
                        </Link>
                    </DropdownItem> */}
                    <DropdownItem className='p-0'>
                        <Link to="/auth-lockscreen-basic" state={{ from: `${location.pathname}${location.search}${location.hash}` }} onClick={setLockRedirectPath} className="dropdown-item">
                            <i
                                className="mdi mdi-lock text-muted fs-16 align-middle me-1"></i> <span className="align-middle">Lock screen</span>
                        </Link>
                    </DropdownItem>
                    <DropdownItem className='p-0'>
                        <Link to="/logout" className="dropdown-item">
                            <i
                                className="mdi mdi-logout text-muted fs-16 align-middle me-1"></i> <span
                                    className="align-middle" data-key="t-logout">Logout</span>
                        </Link>
                    </DropdownItem>
                </DropdownMenu>
            </Dropdown>
        </React.Fragment>
    );
};

export default ProfileDropdown;
