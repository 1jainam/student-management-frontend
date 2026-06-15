import { useState, useEffect, useCallback } from "react";
import { toast } from "react-toastify";
import { apiClient } from "helpers/api_helper";

export const usePayments = (
  status: string,
  search: string = "",
  gateway?: any,
  paymentMode?: any,
  paymentStatus?: any,
  dateRange: string = "",
  feesOption? : any,
  page: number = 1,
) => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const [pagination, setPagination] = useState({
    currentPage: 1,
    lastPage: 1,
    perPage: 20,
    total: 0,
    from: 0,
    to: 0,
  });

  const fetchPayments = useCallback(async () => {
    try {
      setLoading(true);
      const hasAdvancedFilters = search.trim() !== "" ||
        gateway?.value ||
        paymentMode?.value ||
        paymentStatus?.value ||
        dateRange !== ""||
        feesOption?.value;

      const params: any = {};

      if (hasAdvancedFilters) {
        params.page = page;
        if (search.trim()) params.keyword = search.trim();
        if (gateway?.value && gateway.value !== "All") params.Gateway = gateway.value;
        if (paymentMode?.value && paymentMode?.value !== "All") params.PaymentMode = paymentMode.value;
        if (dateRange) params.DateRange = dateRange;
        if (paymentStatus?.value) params.Status = paymentStatus.value;
        if (feesOption?.value) params.Particular = feesOption.value;
      } else {
        if (status) params.Status = status;
        params.page = page;
      }

      const response = await apiClient.get(
        `/payment_list`,
          params
      );

      const payments = response.data.payments;

      const formatted = response.data.payments.data.map((data: any) => ({
        CandidateId:data.CandidateId,
        PaymentId: data.PaymentId,
        CandidateName: `${data.candidate.FirstName} ${data.candidate.LastName}`,
        CourseTitle: data.course.CourseTitle,
        CreatedOn: data.PaymentDate,
        FeesPaid: data.FeesPaid,
        PaymentMode: data.PaymentMode
          ? data.Gateway
            ? `${data.PaymentMode} (${data.Gateway})`
            : data.PaymentMode
          : "",
        CourseTotalFees: data.course?.TotalFees || 0,
        HighPriority : data.HighPriority ==="1",
        totalFeesCurrency: data.course.CurrencyCode,
        FeesPaidCurrencyCode: data.currency.CurrencyCode,
        ActualFeesPaid: data.ActualFeesPaid,
        TotalFees: data.TotalFees,
        Status: data.Status,
        RejectionReason: data.RejectReason,
        paymentReferenceNo: data.PaymentRefNo,
        claimby: data.course.ClaimedByName,
        paymentProof: data.PaymentProof,
        ReceiptNo: data.ReceiptNo,
        paymentCreatedBy: data.createby?.FirstName || null,
      }));

      setData(formatted);
      setPagination({
        currentPage: payments.current_page,
        lastPage: payments.last_page,
        perPage: payments.per_page,
        total: payments.total,
        from: payments.from,
        to: payments.to,
      });
    } catch {
      toast.error("Failed to fetch payments");
    } finally {
      setLoading(false);
    }
  }, [status, search, gateway, paymentMode, paymentStatus, dateRange, feesOption, page]);

  useEffect(() => {
    const timeout = setTimeout(fetchPayments, 400);
    return () => clearTimeout(timeout);
  }, [fetchPayments]);

  

  return {
    data,
    loading,
    ...pagination,
    refetch: fetchPayments
  };
};
