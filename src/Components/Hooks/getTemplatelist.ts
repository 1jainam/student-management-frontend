import { apiClient } from "helpers/api_helper"
import { useCallback, useEffect, useState } from "react"

export const useEmailTemplateList = ({ page }: { page: number | string }) => {
     const [data, setData] = useState<any[]>([])
     const [loading, setLoading] = useState(false)
     const [totalCount, setTotalCount] = useState(0)
     const [pageInfo, setPageInfo] = useState({
          from: 0,
          to: 0,
          lastPage: 1,
     })

     const fetchTemplates = useCallback(async () => {
          try {
               setLoading(true)
               const response = await apiClient.get("/bulkemail_template_list", { page })
               const payload = response?.data
               const pagination = payload?.templates

               if (Array.isArray(pagination?.data)) {
                    setData(pagination.data)
                    setTotalCount(payload?.total_rows || pagination.total || 0)
                    setPageInfo({
                         from: pagination.from || 0,
                         to: pagination.to || 0,
                         lastPage: pagination.last_page || 1,
                    })
               } else {
                    setData([])
                    setTotalCount(0)
                    setPageInfo({
                         from: 0,
                         to: 0,
                         lastPage: 1,
                    })
               }
          } catch (error) {
               console.error(error)
               setData([])
               setTotalCount(0)
               setPageInfo({
                    from: 0,
                    to: 0,
                    lastPage: 1,
               })
          }
          finally {
               setLoading(false)
          }
     }, [page])

     useEffect(() => {
          const timeout = setTimeout(fetchTemplates, 400)
          return () => clearTimeout(timeout)
     }, [fetchTemplates])

     return {
          data,
          loading,
          totalCount,
          pageInfo,
          refetch: fetchTemplates,
     }
}
