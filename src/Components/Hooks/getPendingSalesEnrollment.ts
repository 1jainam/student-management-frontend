import { apiClient } from "helpers/api_helper"
import { useCallback, useEffect, useState } from "react"

export const useGetPendingSalesEnrollnment = ({setLoading, page }: {setLoading:any, page: number }) => {
     const [data, setData] = useState([])

     const [pagination, setPagination] = useState({
          currentPage: 1,
          lastPage: 1,
          perPage: 20,
          total: 0,
          from: 0,
          to: 0,
     })
     const fetchSalesPayment = useCallback(async () => {
          try {
               setLoading(true)
               const response = await apiClient.get('getSalesEnrollments', { page })
               if (response.data) {
                    const data = response.data
                    setData(data.data)
                    setPagination({
                         currentPage: data.current_page,
                         lastPage: data.last_page,
                         perPage: data.per_page,
                         total: data.total,
                         from: data.from,
                         to: data.to,
                    });
               }

          } catch (error) {

          } finally {
               setLoading(false)
          }
     }, [page])
     useEffect(() => {
          const timeout = setTimeout(fetchSalesPayment, 400)
          return () => clearTimeout(timeout)
     }, [fetchSalesPayment])
     return {
          data,
          ...pagination,
          refetch: fetchSalesPayment
     }
}