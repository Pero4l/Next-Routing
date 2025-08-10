export interface useGetAllPostsQueryParams{
    limit?: number;
    byId: number;
}


export interface Post {
    id: number;
    slug: string;
    url: string;
    title: string;
    content: string;
    image: string;
    thumbnail: string;
    status: string;
    category: string;
    publishedAt: string;
    updatedAt: string;
    userId: number;
    body: string
  }