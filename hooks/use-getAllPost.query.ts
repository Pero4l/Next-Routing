"use client"
import { useQuery } from "@tanstack/react-query"
import http from "@/services/http"
import { useGetAllPostsQueryParams } from "@/types/post"



export const useGetAllPostsQuery = (
 params?: useGetAllPostsQueryParams
)  => {
    const {data, isLoading, error, refetch} = useQuery({
        queryKey:["posts", params?.limit, params?.byId ],
        queryFn: () => http.httpGetAllPost(),
    })

    return {data, isLoading, error, refetch}
}
