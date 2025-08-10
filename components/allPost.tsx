'use client'
import Link from 'next/link'
import { useGetAllPostsQuery } from '@/hooks/use-getAllPost.query'
import { useTheme } from 'next-themes'
import { Post } from '@/types/post'




const AllPost = () => {


  const { theme } = useTheme()
  const { data, isLoading, error } = useGetAllPostsQuery()

  if (isLoading) return <p className='text-center font-bold text-5xl pt-44'>Loading...</p>
  if (error) return <p>Something went wrong.</p>

  const allData = data.slice(0, 12)

  console.log(allData);
  

  return (
    <div>
      <h1 className='text-5xl text-center pt-44 font-semibold'>All post</h1>
      <div className='grid grid-cols-3 gap-10 px-32 pt-20'>
        {allData?.map((post: Post, index: number) => (
          <Link href={`/posts/${post.id}`} key={post.id}>
            <div
            key={post.id || index}
            className={`w-fit h-fit p-10 ${theme === 'dark' ? 'bg-gray-900 text-white h-fit' : 'bg-gray-200 h-fit text-black'}`}
          >
            <h1 className='font-semibold'>{post.id}</h1>
            <h3 className='pt-5'>{post.title}</h3>
            <p className='pt-5'>{post.body}</p>
          </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default AllPost
