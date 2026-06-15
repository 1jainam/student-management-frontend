import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Input } from 'reactstrap';
import Navdata from 'Layouts/LayoutMenuData';

//SimpleBar
import SimpleBar from "simplebar-react";

//import images
// import image2 from "../../assets/images/users/avatar-2.jpg";
// import image3 from "../../assets/images/users/avatar-3.jpg";
// import image5 from "../../assets/images/users/avatar-5.jpg";
import { apiClient } from 'helpers/api_helper';
import config from 'config';

interface Candidate {
    CandidateId: string;
    FirstName: string;
    LastName: string;
    ProfilePic?: string;
}

const getInitials = (firstName: string, lastName: string) => {
    return `${firstName?.[0] || ""}${lastName?.[0] || ""}`.toUpperCase();
};

const SearchOption = () => {

    const navData = Navdata().props.children;
    const [searchTerm, setSearchTerm] = useState('');
    const [filterData, setFilterData] = useState([]);
    const [candidates, setCandidates] = useState<Candidate[]>([]);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const searchOptions = document.getElementById("search-close-options") as HTMLElement;
        const dropdown = document.getElementById("search-dropdown") as HTMLElement;
        const searchInput = document.getElementById("search-options") as HTMLInputElement;

        const handleSearchInput = () => {
            const inputLength = searchInput.value.length;
            if (inputLength > 0) {
                dropdown.classList.add("show");
                searchOptions.classList.remove("d-none");
            } else {
                dropdown.classList.remove("show");
                searchOptions.classList.add("d-none");
            }
        };

        searchInput.addEventListener("focus", handleSearchInput);
        searchInput.addEventListener("keyup", handleSearchInput);

        searchOptions.addEventListener("click", () => {
            searchInput.value = "";
            dropdown.classList.remove("show");
            searchOptions.classList.add("d-none");
        });

        document.body.addEventListener("click", (e: any) => {
            if (e.target.getAttribute('id') !== "search-options") {
                dropdown.classList.remove("show");
                searchOptions.classList.add("d-none");
            }
        });
    }, [searchTerm]);

    const onKeyDownPress = (e: any) => {
        const { key } = e;
        if (key === "Enter") {
            e.preventDefault();
            if (candidates.length > 0) {
                navigate(`/candidates/${candidates[0].CandidateId}`);
            } else {
                navigate('/candidate-lists');
            }
        }
    }
    const handleChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        event.preventDefault();
        const value = event.target.value;
        setSearchTerm(value);
        if (value.trim()) {
            setLoading(true);
            try {
                const candidatedata = await apiClient.create(`/candidate_list_view`, { sCandidate: value });
                setCandidates(candidatedata.data.candidates.data || []);
            } catch (error) {
                console.error(error);
                setCandidates([]);
            } finally {
                setLoading(false);
            }
        } else {
            setCandidates([]);
        }
    };

    // Filter routes based on search term
    useEffect(() => {
        const filteredMenuItems = navData.reduce((result: any, menuItem: any) => {
            const lowercaseLabel = menuItem.label ? menuItem.label.toLowerCase() : '';
            const lowercaseLink = menuItem.link ? menuItem.link.toLowerCase() : '';

            if (
                lowercaseLabel.includes(searchTerm.toLowerCase()) ||
                lowercaseLink.includes(searchTerm.toLowerCase())
            ) {
                result.push(menuItem);
            }

            const filteredSubItems = (menuItem.subItems || []).filter((subItem: any) => {
                const lowercaseSubItemLabel = subItem.label ? subItem.label.toLowerCase() : '';
                const lowercaseSubItemLink = subItem.link ? subItem.link.toLowerCase() : '';

                return (
                    lowercaseSubItemLabel.includes(searchTerm.toLowerCase()) ||
                    lowercaseSubItemLink.includes(searchTerm.toLowerCase())
                );
            });

            if (filteredSubItems.length > 0) {
                const menuItemWithSubItems = { ...menuItem, subItems: filteredSubItems };
                result.push(menuItemWithSubItems);
            }

            return result;
        }, []);

        setFilterData(filteredMenuItems);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [searchTerm]);

    return (
        <React.Fragment>
            <form className="app-search d-none d-md-block">
                <div className="position-relative">
                    <Input type="text" className="form-control" placeholder="Search..."
                        id="search-options"
                        value={searchTerm}
                        onKeyDown={onKeyDownPress}
                        onChange={handleChange}
                    />
                    <span className="mdi mdi-magnify search-widget-icon"></span>
                    <span className="mdi mdi-close-circle search-widget-icon search-widget-icon-close d-none"
                        id="search-close-options"></span>
                </div>
                <div className="dropdown-menu dropdown-menu-lg" id="search-dropdown">
                    <SimpleBar style={{ maxHeight: "270px" }}>

                        {/* {filterData.map((menuItem  :any, index) => (
                        <React.Fragment key={index}>
                            {!menuItem.subItems ? (
                            <Link to={menuItem.link} className="dropdown-item notify-item">
                                    <i className={menuItem.icon + " align-middle fs-xl text-muted me-2"}></i>
                                    <span>{menuItem.label}</span>
                            </Link>
                            ) : (
                                <div className="dropdown-header mt-2">
                                <h6 className="text-overflow text-muted mb-1 text-uppercase">{menuItem.label}</h6>
                            </div>
                            )}
                            {menuItem.subItems && menuItem.subItems.length > 0 && (
                            <>
                                {menuItem.subItems.map((subItem : any, subIndex : number) => (
                                 <Link key={subIndex} to={subItem.link} className="dropdown-item notify-item">
                                    <i className={menuItem.icon + " align-middle fs-xl text-muted me-2"}></i>
                                    <span>{subItem.label}</span>
                                </Link>
                                ))}
                            </>
                            )}
                        </React.Fragment>
                        ))} */}


                        {loading && (
                            <div className="dropdown-item notify-item">
                                <span>Loading candidates...</span>
                            </div>
                        )}

                        {!loading && candidates.length === 0 && (
                            <div className="dropdown-item notify-item text-center text-muted">
                                No candidates available
                            </div>
                        )}


                        {candidates.length > 0 && (
                            <>
                                <div className="dropdown-header mt-2">
                                    <h6 className="text-overflow text-muted mb-1 text-uppercase">Candidates</h6>
                                </div>
                                {candidates.slice(0, 5).map((candidate: Candidate) => {

                                    const hasImage = candidate.ProfilePic?.trim() !== "";
                                    const imgSrc = `${config.api.CANDIDATE_PROFILE_PIC_URL}${candidate.ProfilePic}`;
                                    const initials = getInitials(candidate.FirstName, candidate.LastName);

                                    return (
                                        <Link
                                            key={candidate.CandidateId}
                                            to={`/candidates/${candidate.CandidateId}`}
                                            className="dropdown-item notify-item d-flex align-items-center"
                                        >

                                            {hasImage ? (
                                                <img
                                                    src={imgSrc}
                                                    className="me-3 rounded-circle avatar-xs"
                                                    alt="candidate-pic"
                                                />
                                            ) : (
                                                <div
                                                    className="me-3 rounded-circle avatar-xs d-flex align-items-center justify-content-center bg-primary text-white"
                                                    style={{ fontSize: "12px", fontWeight: 600 }}
                                                >
                                                    {initials}
                                                </div>
                                            )}

                                            <div className="flex-grow-1">
                                                <h6 className="m-0">
                                                    {candidate.FirstName} {candidate.LastName}
                                                </h6>
                                            </div>

                                        </Link>
                                    );
                                })}
                            </>
                        )}
                    </SimpleBar>

                    <div className="text-center pt-3 pb-1">
                        <Link to="/candidate-lists" className="btn btn-primary btn-sm">View All Candidate <i
                            className="ri-arrow-right-line ms-1"></i></Link>
                    </div>
                </div>
            </form>
        </React.Fragment>
    );
};

export default SearchOption;