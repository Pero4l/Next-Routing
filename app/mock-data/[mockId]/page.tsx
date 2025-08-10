
import React from 'react'

type PageProps = {
  params: {
    mockId: string
  }
}

const mockData = [
  { id: 1, name: "Mock 1", description: "This is mock data 1" },
  { id: 2, name: "Mock 2", description: "This is mock data 2" },
  { id: 3, name: "Mock 3", description: "This is mock data 3" },
  { id: 4, name: "Mock 4", description: "This is mock data 4" }
]



const Page = ({ params }: PageProps) => {
  const id = Number(params.mockId)
  const mock = mockData.find(item => item.id === id)

  if (!mock) {
    return (
      <div className="p-10 text-red-600 font-bold">
        <h1>404 - Mock data not found</h1>
      </div>
    )
  }

  return (
    <div className="p-10 max-w-md mx-auto bg-white shadow-md rounded-md mt-20">
      <h1 className="text-2xl font-bold mb-4 text-blue-700">Mock Details</h1>
      <p className="mb-2"><span className="font-semibold">ID:</span> {mock.id}</p>
      <p className="mb-2"><span className="font-semibold">Name:</span> {mock.name}</p>
      <p><span className="font-semibold">Description:</span> {mock.description}</p>
    </div>
  )
}

export default Page
