import { useQuery } from "@tanstack/react-query";
import { useGetPostsByIdParams } from "@/types/postId";
import http from "@/services/http";


export const useGetPostsById = (
    params?:useGetPostsByIdParams
) => {
    const {data, isLoading, error, refetch} = useQuery({
        queryKey: ['posts', params?.id],
        queryFn:() => http.httpGetPostById(params?.id || "")
    })

    return {data, isLoading, error, refetch}
}