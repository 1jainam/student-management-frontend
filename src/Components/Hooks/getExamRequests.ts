import { apiClient } from "helpers/api_helper";
import { useCallback, useEffect, useState } from "react"
import { toast } from "react-toastify";

export const useExamRequest = (page: number = 1) =>{
     const [data, setData] = useState<any>(null)
     const [loading, setLoading] = useState<any>(null)
     const [pagination, setPagination] = useState({
          currentPage:1,
          lastPage:1,
          perPage: 20,
          total: 0,
          from:0,
          to: 0
     });

     const getExamRequest = useCallback(async()=>{
          try {
               setLoading(true);
               const response = await apiClient.get(`/exam_request_list?page=${page}`)
               console.log(response)
          
               setData(response.data.data || [])
               setPagination({
                    currentPage: response.data.current_page || 1,
                    lastPage: response.data.last_page || 1,
                    perPage: response.data.per_page || 20,
                    total: response.data.total || 0,
                    from: response.data.from || 0,
                    to: response.data.to || 0
               })
               
          } catch (error) {
               toast.error("Failed to fetch exam requests");
          } finally {
               setLoading(false)
          }
     }, [page])

     useEffect(()=>{
          getExamRequest()
     },[getExamRequest])

     return {
          data,
          loading,
          ...pagination,
          refetch: getExamRequest
     }
}