import { Button, ButtonGroup, Offcanvas, OffcanvasBody, OffcanvasHeader } from "reactstrap"
import { ClaimGlobalFilter, PaymentGlobalFilter,ExtraCourseWiseCandidateGlobalFilter,CourseWiseCandidateGlobalFilter, PDCGlobalFilter,DropoutCandidateGlobalFilter,ExpiredEnrollmentCandidatesGlobalFilter,CandidateReportsGlobalFilter,PaymentRemindersGlobalFilter, ProfileApprovalGlobalFilter,MainLedgerGlobalFilter,UsersGlobalFilter,RevenueReportGlobalFilter,EguruskoolGlobalFilter,EduQualLRFGlobalFilter,QuestionBankGlobalFilter,ListTaskGlobalFilter,TrainingListGlobalFilter,ExamRequestGlobalFilter,ProjectListGlobalFilter, ProjectSubmissionGlobalFilter, ListCourseGlobalFilter, SubjectGlobalFilter, CrmLeadsGlobalFilter, TicketsListGlobalFilter, WelcomeCallGlobalFilter, FacultyAssessmentGlobalFilter } from "./GlobalSearchFilter"

export const FilterSidebar = ({
     show,
     filterHeading,
     paymentFilterProps,
     ticketFilterProps,
     welcomeCallProps,
     claimFilterProps,
     profileApprovalFilterProps,
     projectListProps,
     trainingListFilterProps,
     eguruskoolFilterProps,
     mainledgerFilterProps,
     paymentRemindersFilterProps,
     revenueReportProps,
     projectSubmissionProps,
     EduQualLRFFilterProps,
     CourseWiseCandidateListProps,
     listCourseFilterProps,
     ExtraCourseWiseCandidateListProps,
     candidateReportFilterProps,
     subjectFilterProps,
     crmLeadsFilterProps,
     expiredEnrollmentCandidateFilterProps,
     pdcFilterProps,
     examRequestFilterProps,
     usersFilterProps,
     dropoutCandidateFilterProps,
     taskListFilterProps,
     questionBankFilterProps,
     facultyAssessmentFilterProps,
     oncloseClick,
     isPaymentFilter,
     isTicketsListFilter,
     isMainLedgerFilter,
     isWelcomeCallFilter,
     isCourseWiseCandidateList,
     isEguruskoolFilter,
     isRevenueReportFilter,
     isquestionBankFilter,
     isClaimFilter,
     isProfileApprovalFilter,
     isExpiredEnrollmentCandidateFilter,
     isProjectListFilter,
     isPaymentRemindersFilter,
     isProjectSubmissionFilter,
     isExtraCourseWiseCandidateList,
     isCandidateReportFilter,
     isListCourseFilter,
     isSubjectFilter,
     isDropoutCandidateFilter,
     isUsersFilter,
     isTaskListFilter,
     isCrmLeadsFilter,
     isPDCFilter,
     isEduQualLRFFilter,
     isFacultyAssessmentFilter,
     isTrainingListFilter,
     isExamRequestFilter,
     onResetClick,
     onApplyClick }: any) => {
     return (
          <Offcanvas
               direction="end"
               isOpen={show}
          >
               <OffcanvasHeader toggle={oncloseClick}>
                    {filterHeading}
               </OffcanvasHeader>

               <OffcanvasBody>
                    {isPaymentFilter && (
                         <PaymentGlobalFilter {...paymentFilterProps} />
                    )}
                    {isTicketsListFilter && (
                         <TicketsListGlobalFilter {...ticketFilterProps} />
                    )}
                    {isWelcomeCallFilter && (
                         <WelcomeCallGlobalFilter {...welcomeCallProps} />
                    )}
                    {isClaimFilter && (
                         <ClaimGlobalFilter {...claimFilterProps} />
                    )}
                    {isProfileApprovalFilter && (
                         <ProfileApprovalGlobalFilter {...profileApprovalFilterProps} />
                    )}
                    {isProjectListFilter && (
                         <ProjectListGlobalFilter {...projectListProps} />
                    )}
                    {isProjectSubmissionFilter && (
                         <ProjectSubmissionGlobalFilter {...projectSubmissionProps} />
                    )}
                    {isListCourseFilter && (
                         <ListCourseGlobalFilter {...listCourseFilterProps} />
                    )}
                    {isSubjectFilter && (
                         <SubjectGlobalFilter {...subjectFilterProps} />
                    )}
                    {isCrmLeadsFilter && (
                         <CrmLeadsGlobalFilter {...crmLeadsFilterProps} />
                    )}
                     {isPDCFilter && (
                         <PDCGlobalFilter {...pdcFilterProps} />
                    )}
                    {isExamRequestFilter && (
                    <ExamRequestGlobalFilter {...examRequestFilterProps} />
                      )}
                       {isTrainingListFilter && (
                        <TrainingListGlobalFilter {...trainingListFilterProps} />
                        )}
                         {isTaskListFilter && (
                        <ListTaskGlobalFilter {...taskListFilterProps} />
                        )}
                         {isFacultyAssessmentFilter && (
                        <FacultyAssessmentGlobalFilter {...facultyAssessmentFilterProps} />
                        )}
                        {isquestionBankFilter && (
                            <QuestionBankGlobalFilter {...questionBankFilterProps} />
                        )}
                        {isEguruskoolFilter && (
                            <EguruskoolGlobalFilter {...eguruskoolFilterProps} />
                        )}
                         {isEduQualLRFFilter && (
                            <EduQualLRFGlobalFilter {...EduQualLRFFilterProps} />
                        )}
                        {isRevenueReportFilter && (
                         <RevenueReportGlobalFilter {...revenueReportProps} />
                         )}
                         {isUsersFilter && (
                         <UsersGlobalFilter {...usersFilterProps} />
                         )}
                         {isMainLedgerFilter && (
                         <MainLedgerGlobalFilter {...mainledgerFilterProps} />
                         )}
                         {isPaymentRemindersFilter && (
                         <PaymentRemindersGlobalFilter {...paymentRemindersFilterProps} />
                         )}
                          {isCandidateReportFilter && (
                         <CandidateReportsGlobalFilter {...candidateReportFilterProps} />
                         )}
                         {isExpiredEnrollmentCandidateFilter && (
                         <ExpiredEnrollmentCandidatesGlobalFilter {...expiredEnrollmentCandidateFilterProps} />
                         )}
                         {isDropoutCandidateFilter && (
                         <DropoutCandidateGlobalFilter {...dropoutCandidateFilterProps} />
                         )}
                         {isCourseWiseCandidateList && (
                         <CourseWiseCandidateGlobalFilter {...CourseWiseCandidateListProps} />
                         )}
                         {isExtraCourseWiseCandidateList && (
                         <ExtraCourseWiseCandidateGlobalFilter {...ExtraCourseWiseCandidateListProps} />
                         )}
                         

               </OffcanvasBody>

               <div className="offcanvas-footer p-3">
                    <ButtonGroup className="w-100">
                         <Button onClick={onResetClick}>
                              Reset Filter
                         </Button>
                         <Button color="success" onClick={onApplyClick}>
                              Apply Filter
                         </Button>
                    </ButtonGroup>
               </div>

          </Offcanvas>
     )
}