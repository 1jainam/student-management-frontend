import { apiClient } from "helpers/api_helper";
import { useCallback, useEffect, useState } from "react"
import { toast } from "react-toastify";

export const GetWelcomeCalls = (searchTerm?: any, status?: any, page: number = 1) => {
     const [candidates, setCandidates] = useState<any>([]);
     const [loading, setLoading] = useState(false);
     const [totalRecords, setTotalRecords] = useState(0)
     const [pagination, setPagination] = useState({
          currentPage: 1,
          lastPage: 1,
          perPage: 20,
          total: 0,
          from: 0,
          to: 0,
     });

     let params: any = {}
     if (searchTerm) params.Keyword = searchTerm;
     console.log(status)
     if (status) params.Status = status.value;
     params.page = page;


     const fetchWelcomeCall = useCallback(
          async () => {
               try {
                    setLoading(true);
                    console.log(params);
                    const response = await apiClient.get(`/welcomecall_list`, {
                        ...params,
                    });
                    if (response.data) {
                         setCandidates(response.data.data || []);
                         setPagination({
                              currentPage: response.data.current_page,
                              lastPage: response.data.last_page,
                              perPage: response.data.per_page,
                              total: response.data.total,
                              from: response.data.from,
                              to: response.data.to,
                         });
                         setTotalRecords(response.data.total || 0);
                    }
               } catch (err: any) {
                    if (err.name === 'AbortError') {
                        console.log('Request cancelled');
                    } else {
                        toast("Failed to fetch data.");
                    }
               } finally {
                    setLoading(false);
               }
          }, [searchTerm, page, status]
     )

     useEffect(() => {
          const timeout = setTimeout(fetchWelcomeCall, 400);
          return () => clearTimeout(timeout);
     }, [fetchWelcomeCall])


     return {
          candidates,
          ...pagination,
          loading,
          totalRecords,
          refetchWelcomeCalls: fetchWelcomeCall
     }
}
