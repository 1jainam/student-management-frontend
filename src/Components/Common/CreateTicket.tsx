import { apiClient } from "@/helpers/api_helper"
import { useEffect, useState } from "react"
import Select from "react-select"
import { Input, Label, Modal, ModalBody, ModalHeader } from "reactstrap"
import { toast } from "react-toastify"

interface props {
     candidateID?: string | number
     showModal: boolean
     toggle: () => void
     onSuccess?: () => void
}

const selectStyle = {
     option: (styles: any, { isSelected, isFocused }: any) => ({
          ...styles,
          backgroundColor: isSelected ? "var(--vz-primary)" : isFocused ? "var(--vz-primary-bg-subtle)" : styles.backgroundColor,
     }),
     control: (styles: any, state: any) => ({
          ...styles,
          boxShadow: "var(--vz-primary)",
          borderColor: state.isFocused ? "var(--vz-primary)" : styles.borderColor,
          ":hover": { borderColor: "var(--vz-primary)" }
     })
};

export const CreateTicket = ({ candidateID, showModal, toggle, onSuccess }: props) => {
     const [courseOptions, setCourseOptions] = useState([])
     const [selectedFile, setSelectedFile] = useState<File | null>(null);
     const [selectedRelatedTo, setSelectedRelatedTo] = useState<any>(null);
     const [selectedCourse, setSelectedCourse] = useState<any>(null);
     const [issueSummary, setIssueSummary] = useState("");
     const [issueDesc, setIssueDesc] = useState("");
     const [submitting, setSubmitting] = useState(false);
     const enrolledCustomer = async () => {
          if (!candidateID) return;
          const fetchResult = await apiClient.get(`/get_enroll_course/${candidateID}`)
          // console.table(fetchResult.data)
          const options = fetchResult?.data?.map((d: any) => ({
               label: d.CourseTitle,
               value: d.CourseId
          }))
          setCourseOptions(options)
     }
     const handleFileChange = (e: any) => {
          const file = e.target.files[0];
          if (file) {
               setSelectedFile(file);
          }
     };
     const removeFile = () => setSelectedFile(null);

     const resetForm = () => {
          setSelectedRelatedTo(null);
          setSelectedCourse(null);
          setIssueSummary("");
          setIssueDesc("");
          setSelectedFile(null);
     };

     useEffect(() => {
          if (showModal) {
               enrolledCustomer()
          }
     }, [candidateID, showModal])

     useEffect(() => {
          if (!showModal) {
               resetForm();
          }
     }, [showModal]);

     const handleCreateTicket = async () => {
          if (!candidateID) {
               toast.error("Candidate ID is missing.");
               return;
          }

          if (!selectedRelatedTo?.value) {
               toast.warning("Please select related to.");
               return;
          }

          if (!issueSummary.trim()) {
               toast.warning("Please enter issue summary.");
               return;
          }
          
          if (!selectedCourse?.value) {
               toast.warning("Please select course.");
               return;
          }


          const data = new FormData();
          data.append("CandidateId", String(candidateID));
          data.append("RelatedTo", selectedRelatedTo.value);
          data.append("IssueSummary", issueSummary.trim());
          data.append("IssueDesc", issueDesc.trim());
          data.append("CourseId", String(selectedCourse.value));

          if (selectedFile) {
               data.append("Attachment", selectedFile);
          }

          setSubmitting(true);
          try {
               const response: any = await apiClient.create("/create_ticket", data);
               if (response?.data.success) {
                    toast.success(response?.message || "Ticket created successfully.");
                    resetForm();
                    toggle();
                    onSuccess?.();
                    return;
               }
               toast.error(response?.message || "Failed to create ticket.");
          } catch (error: any) {
               toast.error(error || "Failed to create ticket.");
          } finally {
               setSubmitting(false);
          }
     };

     if (!candidateID) return null;

     const RelatedToOptions = [
          {
               label: "My Course",
               value: "MyCourse"
          },
          {
               label: "Case Studies",
               value: "CaseStudy"
          },
          {
               label: "Payment",
               value: "Payment"
          },
          {
               label: "Exam",
               value: "Exam"
          },
          {
               label: "Study Material",
               value: "StudyMaterial"
          },
          {
               label: "Lectures",
               value: "Lectures"
          },
          {
               label: "Result",
               value: "Result"
          },
          {
               label: "Certificate",
               value: "Certificate"
          },
          {
               label: "Attestation",
               value: "Attestation",
          },
          {
               label: "New Enrollment",
               value: "NewEnrollment"
          },
          {
               label: "Webinars",
               value: "Webinars"
          }
     ]
     return (
          <Modal backdrop isOpen={showModal} toggle={toggle} size="xl">
               <ModalHeader toggle={toggle} className="border border-b pb-2">
                    Create Ticket
               </ModalHeader>
               <ModalBody className="p-6">
                    <div className="row row-cols-2 g-4 mb-4">
                         {/* Row 1: Category and Subject */}
                         <div>
                              <Label className="font-semibold mb-1 block">Related To</Label>
                              <Select
                                   styles={selectStyle}
                                   options={RelatedToOptions}
                                   className="w-full"
                                   value={selectedRelatedTo}
                                   onChange={(option: any) => setSelectedRelatedTo(option)}
                              />
                         </div>
                         <div>
                              <Label className="font-semibold mb-1 block">Course</Label>
                              <Select
                                   styles={selectStyle}
                                   options={courseOptions}
                                   className="w-full"
                                   value={selectedCourse}
                                   onChange={(option: any) => setSelectedCourse(option)}
                              />
                         </div>
                    </div>
                    {/* Row 2: Subject */}
                    <div className="mb-4">
                         <Label className="font-semibold mb-1 block">Subject</Label>
                         <Input
                              placeholder="e.g. Access issue with Module 1"
                              className="w-full"
                              value={issueSummary}
                              onChange={(e) => setIssueSummary(e.target.value)}
                         />
                    </div>

                    {/* Row 3: Message */}
                    <div className="mb-4">
                         <Label className="font-semibold mb-1 block">
                              Message
                              <span className="text-muted fw-normal ms-1" style={{ fontSize: "0.6rem" }}>Brief description</span>
                         </Label>
                         <div>
                              <textarea
                                   rows={4}
                                   style={{ width: "100%", resize: "none" }}
                                   className="form-control"
                                   placeholder="Describe your issue here..."
                                   value={issueDesc}
                                   onChange={(e) => setIssueDesc(e.target.value)}
                              />
                         </div>
                    </div>
                    {/* Row 4: File Attachment */}
                    <div>

                         <Label className="font-semibold mb-2 block text-gray-700">Attachment</Label>
                         {!selectedFile ? (
                              <div className="p-2 mb-4">
                                   <div className="text-center p-4 border border-dashed">
                                        <i className="ri-arrow-up-line"></i>
                                        <label htmlFor="file">Upload Attachment</label>
                                   </div>
                                   <Input id="file" name="attachment" onChange={handleFileChange} type="file" accept="image/*, .pdf, .doc" style={{
                                        display: "none"
                                   }} />
                              </div>
                         ) : (
                              <div className="d-flex p-2 align-items-center">
                                   <div className="flex-shrink-0">
                                        <div className="bg-primary bg-opacity-10 p-2 rounded">
                                             <i className="ri-file-text-line fs-4 text-primary"></i>
                                        </div>
                                   </div>
                                   <div className="flex-grow-1 ms-3">
                                        <h6 className="mb-0 text-dark text-truncate" style={{ maxWidth: '250px' }}>
                                             {selectedFile?.name || ""}
                                        </h6>
                                        <small className="text-muted">
                                             {(selectedFile?.size / 1024).toFixed(1)} KB
                                        </small>
                                   </div>
                                   <button
                                        type="button"
                                        className="btn btn-sm btn-outline-danger border-0"
                                        onClick={removeFile}
                                   >
                                        <i className="ri-delete-bin-line fs-5" ></i>
                                   </button>
                              </div>
                         )
                         }
                    </div>
                    <div className="text-end">
                         <button className="btn btn-primary" onClick={handleCreateTicket} disabled={submitting}>
                              {submitting ? "Creating..." : "Create Ticket"}
                         </button>
                    </div>

               </ModalBody>
          </Modal >
     )
}
