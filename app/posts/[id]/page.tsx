'use client'
import { useParams } from "next/navigation"
import { useGetPostsById } from "@/hooks/use-getPostById.query"
import { PostId } from "@/types/postId"
import { useTheme } from 'next-themes'

const Page = () => {
    const params = useParams()

    const postId =params?.id as PostId

    const { theme } = useTheme()

    if(!postId){
        return <p className="text-red-700 text-5xl text-center pt-44">Post not found</p>
    }

    const {data, isLoading, error} = useGetPostsById({id: postId})

    if(isLoading) return <p className=" font-bold text-5xl text-center pt-44">Loading............</p>

    if(error) return <p>Unable to fetch post</p>

  return (
    <div>
       <div>
        <h1 className="text-7xl font-bold text-center pt-32 ">Post Detail</h1>
            <div className={`w-fit h-fit mx-60 p-20 px-60  mt-20 text-center ${theme === 'dark' ? 'bg-gray-900 text-white h-fit' : 'bg-gray-200 h-fit text-black'}`}>
            <h1 className="font-bold text-3xl pb-10"> This is the post title: {data?.title}</h1>
            <p className="font-bold pb-5 text-xl">This is the post ID: {data?.id}</p>
            <h1 className="font-bold">This is the post body: {data?.body}</h1>
            
            </div>
       </div>
    </div>
  )
}

export default Page
