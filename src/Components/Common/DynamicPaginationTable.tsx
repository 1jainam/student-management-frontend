import React, { Fragment, useEffect, useState } from "react";
import { Button, CardBody, Col, Row, Table } from "reactstrap";
import { useSearchParams } from "react-router-dom";

import {
  Column,
  Table as ReactTable,
  ColumnFiltersState,
  FilterFn,
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  flexRender
} from '@tanstack/react-table';

import { rankItem } from '@tanstack/match-sorter-utils';
import { FilterSidebar } from "./filterSidebar";
import "../../assets/scss/mycss.css"

// Column Filter
const Filter = ({
  column
}: {
  column: Column<any, unknown>;
  table: ReactTable<any>;
}) => {
  const columnFilterValue = column.getFilterValue();

  return (
    <>
      <DebouncedInput
        type="text"
        value={(columnFilterValue ?? '') as string}
        onChange={value => column.setFilterValue(value)}
        placeholder="Search..."
        className="w-36 border shadow rounded"
        list={column.id + 'list'}
      />
      <div className="h-1" />
    </>
  );
};

// Global Filter
const DebouncedInput = ({
  value: initialValue,
  onChange,
  debounce = 500,
  ...props
}: {
  value: string | number;
  onChange: (value: string | number) => void;
  debounce?: number;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'>) => {
  const [value, setValue] = useState(initialValue);

  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      onChange(value);
    }, debounce);

    return () => clearTimeout(timeout);
  }, [debounce, onChange, value]);

  return (
    <input {...props} value={value} id="search-bar-0" className="form-control search" onChange={e => setValue(e.target.value)} />
  );
};

const TableSkeleton = ({ columnsCount, rowsCount = 5 }: { columnsCount: number, rowsCount?: number }) => {
  return (
    <tbody>
      {Array.from({ length: rowsCount }).map((_, rowIndex) => (
        <tr key={`skeleton-row-${rowIndex}`}>
          {Array.from({ length: columnsCount }).map((_, colIndex) => (
            <td key={`skeleton-col-${colIndex}`}>
              <span className="skeleton-loader"></span>
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  );
};

interface TableContainerProps {
  columns?: any;
  data?: any;
  pageCount?: any;
  currentPage?: any;
  onPageChange?: (page: number) => void;
  historyKey?: string;
  syncPageWithUrl?: boolean;
  syncSearchWithUrl?: boolean;
  total?: number;
  from?: number;
  to?: number;
  loading?: any;
  onResetClick?: any;
  onApplyClick?: any;
  oncloseClick?: any;
  setShowFilter?: any;
  showFilter?: any;
  ishideFilterButton?: any
  isSidebarFilter?: any;
  isProductsFilter?: any;
  isPaymentFilter?: any;
  isWelcomeCallFilter?: any;
  isTicketsListFilter?: any;
  isTrainingListFilter?:any;
  isEduQualLRFFilter?:any;
  isTaskListFilter?:any;
  isFacultyAssessmentFilter?:any;
  isClaimFilter?: any;
  isquestionBankFilter?: any;
  isUsersFilter ?:any;
  isProfileApprovalFilter?: any;
  isEguruskoolFilter?: any;
  isPaymentRemindersFilter?:any;
  isProjectListFilter?: any;
  isProjectSubmissionFilter?: any;
  isCourseWiseCandidateList?:any;
  isDropoutCandidateFilter?:any;
  isListCourseFilter?: any;
  isCandidateReportFilter?:any;
  isExpiredEnrollmentCandidateFilter?:any;
  isMainLedgerFilter?:any;
  isSubjectFilter?: any;
  isExtraCourseWiseCandidateList?:any;
  isRevenueReportFilter?:any;
  isCrmLeadsFilter?: any;
  isExamRequestFilter?: any;
  isPDCFilter?:any;
  customPageSize?: any;
  tableClass?: any;
  theadClass?: any;
  trClass?: any;
  thClass?: any;
  divClass?: any;
  SearchPlaceholder?: any;
  handleLeadClick?: any;
  globalFilter?: string;
  manualFiltering?: boolean;
  paymentFilterProps?: any;
  ticketFilterProps?: any;
  welcomeCallProps?: any;
  usersFilterProps?:any;
  claimFilterProps?: any;
  profileApprovalFilterProps?: any;
  questionBankFilterProps?: any;
  mainledgerFilterProps?:any;
  projectListProps?: any;
  setGlobalFilter?: (value: string) => void;
  projectSubmissionProps?: any;
  listCourseFilterProps?: any;
  dropoutCandidateFilterProps?:any;
  CourseWiseCandidateListProps?:any;
  ExtraCourseWiseCandidateListProps?:any;
  expiredEnrollmentCandidateFilterProps?:any;
  paymentRemindersFilterProps?:any;
  examRequestFilterProps?: any;
  candidateReportFilterProps?:any;
  revenueReportProps?:any;
  taskListFilterProps?:any;
  subjectFilterProps?: any;
  facultyAssessmentFilterProps?:any;
  trainingListFilterProps?:any;
  eguruskoolFilterProps?: any;
  EduQualLrfFilterProps?:any;
  crmLeadsFilterProps?: any;
  pdcFilterProps?: any;
  isMultiDeleteButton?: boolean;
  onMultiDeleteClick?: () => void;
  showAddbutton?: boolean,
  onAddClick?: () => void;
  addButtonLabel?: string;
  extraActions?: React.ReactNode;
  
}

const TableContainer = ({
  columns,
  data,
  pageCount,
  currentPage,
  onPageChange,
  historyKey,
  syncPageWithUrl = true,
  syncSearchWithUrl,
  total,
  from,
  to,
  loading,
  onResetClick,
  onApplyClick,
  oncloseClick,
  setShowFilter,
  showFilter,
  isSidebarFilter,
  ishideFilterButton = false,
  isProductsFilter,
  isPaymentFilter,
  isExpiredEnrollmentCandidateFilter,
  isTicketsListFilter,
  isTaskListFilter,
  isWelcomeCallFilter,
  isDropoutCandidateFilter,
  isCourseWiseCandidateList,
  isClaimFilter,
  isUsersFilter ,
  isExamRequestFilter,
  isRevenueReportFilter,
  isFacultyAssessmentFilter,
  isTrainingListFilter,
  isPaymentRemindersFilter,
  isquestionBankFilter,
  isProfileApprovalFilter,
  isCandidateReportFilter,
  isEguruskoolFilter,
  isProjectListFilter,
  isProjectSubmissionFilter,
  isExtraCourseWiseCandidateList,
  isMainLedgerFilter,
  isEduQualLRFFilter,
  isListCourseFilter,
  isSubjectFilter,
  isCrmLeadsFilter,
  isPDCFilter,
  customPageSize,
  tableClass,
  theadClass,
  trClass,
  thClass,
  divClass,
  SearchPlaceholder,
  globalFilter,
  manualFiltering = false,
  setGlobalFilter,
  ticketFilterProps,
  paymentFilterProps,
  dropoutCandidateFilterProps,
  expiredEnrollmentCandidateFilterProps,
  mainledgerFilterProps,
  CourseWiseCandidateListProps,
  welcomeCallProps,
  paymentRemindersFilterProps,
  usersFilterProps,
  claimFilterProps,
  taskListFilterProps,
  revenueReportProps,
  profileApprovalFilterProps,
  projectListProps,
  facultyAssessmentFilterProps,
  ExtraCourseWiseCandidateListProps,
  projectSubmissionProps,
  questionBankFilterProps,
  candidateReportFilterProps,
  examRequestFilterProps,
  listCourseFilterProps,
  subjectFilterProps,
  EduQualLrfFilterProps,
  trainingListFilterProps,
  crmLeadsFilterProps,
  pdcFilterProps,
  eguruskoolFilterProps,
  isMultiDeleteButton,
  onMultiDeleteClick,
  onAddClick,
  showAddbutton=true,
  addButtonLabel = "Add",
  extraActions,
}: TableContainerProps) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const pageParamKey = historyKey ? `${historyKey}_page` : "page";
  const keywordParamKey = historyKey ? `${historyKey}_q` : "q";
  const shouldSyncSearch = typeof syncSearchWithUrl === "boolean" ? syncSearchWithUrl : Boolean(setGlobalFilter);
  const [isPageRestoreReady, setIsPageRestoreReady] = useState(false);
  const [isSearchRestoreReady, setIsSearchRestoreReady] = useState(false);

  useEffect(() => {
    setIsPageRestoreReady(false);
    setIsSearchRestoreReady(false);
  }, [pageParamKey, keywordParamKey]);

  useEffect(() => {
    if (!syncPageWithUrl) {
      setIsPageRestoreReady(true);
      return;
    }

    if (!onPageChange || currentPage === undefined || currentPage === null) {
      setIsPageRestoreReady(true);
      return;
    }

    if (!syncPageWithUrl || !onPageChange || isPageRestoreReady) {
      return;
    }

    const parsedPage = Number(searchParams.get(pageParamKey));
    if (Number.isInteger(parsedPage) && parsedPage > 0 && parsedPage !== Number(currentPage)) {
      onPageChange(parsedPage);
    }
    setIsPageRestoreReady(true);
  }, [currentPage, isPageRestoreReady, onPageChange, pageParamKey, searchParams, syncPageWithUrl]);

  useEffect(() => {
    if (!shouldSyncSearch) {
      setIsSearchRestoreReady(true);
      return;
    }

    if (!setGlobalFilter) {
      setIsSearchRestoreReady(true);
      return;
    }

    if (!shouldSyncSearch || !setGlobalFilter || isSearchRestoreReady) {
      return;
    }

    const urlKeyword = searchParams.get(keywordParamKey) ?? "";
    if (urlKeyword !== (globalFilter ?? "")) {
      setGlobalFilter(urlKeyword);
    }
    setIsSearchRestoreReady(true);
  }, [globalFilter, isSearchRestoreReady, keywordParamKey, searchParams, setGlobalFilter, shouldSyncSearch]);

  useEffect(() => {
    if (!isPageRestoreReady || !isSearchRestoreReady) {
      return;
    }

    const nextParams = new URLSearchParams(searchParams);
    let didChange = false;

    if (syncPageWithUrl) {
      const page = Number(currentPage) || 1;
      const current = searchParams.get(pageParamKey);
      if (page <= 1) {
        if (current !== null) {
          nextParams.delete(pageParamKey);
          didChange = true;
        }
      } else if (current !== String(page)) {
        nextParams.set(pageParamKey, String(page));
        didChange = true;
      }
    }

    if (shouldSyncSearch) {
      const keyword = String(globalFilter ?? "").trim();
      const current = searchParams.get(keywordParamKey) ?? "";
      if (!keyword) {
        if (current) {
          nextParams.delete(keywordParamKey);
          didChange = true;
        }
      } else if (current !== keyword) {
        nextParams.set(keywordParamKey, keyword);
        didChange = true;
      }
    }

    if (didChange) {
      setSearchParams(nextParams, { replace: true });
    }
  }, [
    currentPage,
    globalFilter,
    isPageRestoreReady,
    isSearchRestoreReady,
    keywordParamKey,
    pageParamKey,
    searchParams,
    setSearchParams,
    shouldSyncSearch,
    syncPageWithUrl,
  ]);

  // const [globalFilter, setGlobalFilter] = useState('');

  const fuzzyFilter: FilterFn<any> = (row, columnId, value, addMeta) => {
    const itemRank = rankItem(row.getValue(columnId), value);
    addMeta({
      itemRank
    });
    return itemRank.passed;
  };


  const table = useReactTable({
    columns,
    data,
    filterFns: {
      fuzzy: fuzzyFilter,
    },
    state: {
      globalFilter,
    },
    getCoreRowModel: getCoreRowModel(),
    manualPagination: true,
    manualFiltering,
    pageCount: pageCount,
    getFilteredRowModel:getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel()
  });

  const {
    getHeaderGroups,
    getRowModel,
    setPageSize,
    getState
  } = table;

  useEffect(() => {
    Number(customPageSize) && setPageSize(Number(customPageSize));
  }, [customPageSize, setPageSize]);

  useEffect(() => {
    table.setPageIndex(0);
  }, [data]);

  return (
    <Fragment>
      {
        isSidebarFilter && <Row className="mb-3">
          <CardBody className="border border-dashed border-end-0 border-start-0">
            <form onSubmit={(e) => e.preventDefault()}>
              <Row>
                <Col sm={6}>
                  <div className={(isProductsFilter) ? "search-box me-2 mb-2 d-inline-block" : "search-box me-2 mb-2 d-inline-block col-12"}>
                    <DebouncedInput
                      value={globalFilter ?? ''}
                      onChange={value => setGlobalFilter?.(String(value))}
                      placeholder={SearchPlaceholder}
                    />
                    <i className="bx bx-search-alt search-icon"></i>
                  </div>
                </Col>
                <Col sm={6}>
                  <div className="d-flex align-items-center justify-content-end gap-2">
                    {isMultiDeleteButton && (
                      <Button
                        color="soft-danger"
                        onClick={onMultiDeleteClick}
                        className="btn btn-soft-danger"
                      >
                        <i className="ri-delete-bin-2-line"></i>
                      </Button>
                    )}
                  
                    {!ishideFilterButton &&
                      <Button color="primary" onClick={() => setShowFilter(true)}>
                        <i className="ri-equalizer-fill me-1 align-bottom"></i>
                        Filters
                      </Button>
                    }
                    {showAddbutton && onAddClick && (
                      <Button
                        color="primary"
                        className="add-btn"
                        onClick={onAddClick}
                      >
                        <i className="ri-add-line align-bottom me-1"></i>
                        {addButtonLabel}
                      </Button>
                    )}

                    {/* Any extra actions (dropdowns, etc.) */}
                    {extraActions}

                  </div>
                </Col>
                <FilterSidebar
                  show={showFilter}
                  filterHeading="Filters"
                  paymentFilterProps={paymentFilterProps}
                  ticketFilterProps={ticketFilterProps}
                  facultyAssessmentFilterProps={facultyAssessmentFilterProps}
                  welcomeCallProps={welcomeCallProps}
                  claimFilterProps={claimFilterProps}
                  usersFilterProps={usersFilterProps}
                  taskListFilterProps={taskListFilterProps}
                  examRequestFilterProps={examRequestFilterProps}
                  EduQualLRFFilterProps={EduQualLrfFilterProps}
                  ExtraCourseWiseCandidateListProps={ExtraCourseWiseCandidateListProps}
                  profileApprovalFilterProps={profileApprovalFilterProps}
                CourseWiseCandidateListProps={CourseWiseCandidateListProps}
                  projectListProps={projectListProps}
                  paymentRemindersFilterProps={paymentRemindersFilterProps}
                  projectSubmissionProps={projectSubmissionProps}
                  candidateReportFilterProps={candidateReportFilterProps}
                  listCourseFilterProps={listCourseFilterProps}
                  subjectFilterProps={subjectFilterProps}
                  eguruskoolFilterProps={eguruskoolFilterProps}
                  revenueReportProps={revenueReportProps}
                  expiredEnrollmentCandidateFilterProps={expiredEnrollmentCandidateFilterProps}
                  crmLeadsFilterProps={crmLeadsFilterProps}
                  trainingListFilterProps={trainingListFilterProps}
                  pdcFilterProps={pdcFilterProps}
                  mainledgerFilterProps={mainledgerFilterProps}
                  questionBankFilterProps={questionBankFilterProps}
                  dropoutCandidateFilterProps={dropoutCandidateFilterProps}
                  oncloseClick={oncloseClick}
                  isPaymentFilter={isPaymentFilter}
                  isTicketsListFilter={isTicketsListFilter}
                  isWelcomeCallFilter={isWelcomeCallFilter}
                  isUsersFilter={isUsersFilter}
                  isFacultyAssessmentFilter={isFacultyAssessmentFilter}
                  isClaimFilter={isClaimFilter}
                  isProfileApprovalFilter={isProfileApprovalFilter}
                  isProjectListFilter={isProjectListFilter}
                  isProjectSubmissionFilter={isProjectSubmissionFilter}
                  isListCourseFilter={isListCourseFilter}
                  isEduQualLRFFilter={isEduQualLRFFilter}
                  isCourseWiseCandidateList={isCourseWiseCandidateList}
                  isExtraCourseWiseCandidateList={isExtraCourseWiseCandidateList}
                  isDropoutCandidateFilter={isDropoutCandidateFilter}
                  isTaskListFilter={isTaskListFilter}
                  isPaymentRemindersFilter={isPaymentRemindersFilter}
                  isSubjectFilter={isSubjectFilter}
                  isTrainingListFilter={isTrainingListFilter}
                  isquestionBankFilter={isquestionBankFilter}
                  isRevenueReportFilter={isRevenueReportFilter}
                  isExpiredEnrollmentCandidateFilter={isExpiredEnrollmentCandidateFilter}
                  isEguruskoolFilter={isEguruskoolFilter}
                  isCandidateReportFilter={isCandidateReportFilter}
                  isCrmLeadsFilter={isCrmLeadsFilter}
                  isMainLedgerFilter={isMainLedgerFilter}
                  isExamRequestFilter={isExamRequestFilter}
                  isPDCFilter={isPDCFilter}
                  onResetClick={onResetClick}
                  onApplyClick={onApplyClick}
                />
              </Row>
            </form>
          </CardBody>
        </Row>
      }

      {/* {
        loading ? (<Loader />) :
          ( */}
      <div className={divClass}>
        <Table responsive hover className={tableClass}>
          <thead className={theadClass}>
            {getHeaderGroups().map((headerGroup: any) => (
              <tr className={trClass} key={headerGroup.id}>
                {headerGroup.headers.map((header: any) => (
                  <th key={header.id} className={thClass}  {...{
                    onClick: header.column.getToggleSortingHandler(),
                  }}>
                    {header.isPlaceholder ? null : (
                      <React.Fragment>
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                        {{
                          asc: ' ',
                          desc: ' ',
                        }
                        [header.column.getIsSorted() as string] ?? null}
                        {header.column.getCanFilter() ? (
                          <div>
                            <Filter column={header.column} table={table} />
                          </div>
                        ) : null}
                      </React.Fragment>
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          {loading ? (
            <TableSkeleton columnsCount={columns.length} rowsCount={customPageSize || 20} />
          ) : (

            <tbody>
              {getRowModel().rows.length > 0 ?
                (getRowModel().rows.map((row: any) => {
                  return (
                    <tr key={row.id}>
                      {row.getVisibleCells().map((cell: any) => {
                        return (
                          <td key={cell.id}>
                            {flexRender(
                              cell.column.columnDef.cell,
                              cell.getContext()
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })) : (
                  <tr>
                    <td colSpan={columns.length} className="text-muted py-5 text-center">
                      No Data Available
                    </td>
                  </tr>
                )
              }
            </tbody>
          )}
        </Table>
      </div>
      {/* )
      } */}

      <Row className="align-items-center mt-2 g-3 text-center text-sm-start">
        <div className="col-sm">
          <div className="text-muted">
            {(() => {
              const { pageIndex, pageSize } = getState().pagination;
              const start = data.length === 0 ? 0 : pageIndex * pageSize + 1;
              const end = Math.min(start + pageSize - 1, data.length);

              return (
                <>
                  Showing
                  <span className="fw-semibold ms-1">{from ?? 0}</span> to
                  <span className="fw-semibold ms-1">{to ?? 0}</span> of
                  <span className="fw-semibold ms-1">{total ?? 0}</span> Results
                </>
              );
            })()}
          </div>

        </div>

        <div className="col-sm-auto">
          <ul className="pagination pagination-separated pagination-md justify-content-center justify-content-sm-start mb-0">

            {/* Previous */}
            <li className={currentPage === 1 ? "page-item disabled" : "page-item"}>
              <a
                href="#"
                className="page-link"
                onClick={(e) => {
                  e.preventDefault();
                  if (currentPage && currentPage > 1) {
                    onPageChange?.(currentPage - 1);
                  }
                }}
              >
                &lt;
              </a>
            </li>

            {/* Current Page Info */}
            <li className="page-item disabled">
              <span className="page-link">
                Page {currentPage} of {pageCount}
              </span>
            </li>

            {/* Next */}
            <li className={currentPage === pageCount ? "page-item disabled" : "page-item"}>
              <a
                href="#"
                className="page-link"
                onClick={(e) => {
                  e.preventDefault();
                  if (currentPage && pageCount && currentPage < pageCount) {
                    onPageChange?.(currentPage + 1);
                  }
                }}
              >
                &gt;
              </a>
            </li>

          </ul>
        </div>


      </Row>
    </Fragment>
  );
};

export default TableContainer;
