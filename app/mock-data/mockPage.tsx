'use client'
import Link from 'next/link'
import React, { useState } from 'react'

const MockPage = () => {
  const [mockData, setMockData] = useState([
    {
      id: 1,
      name: "Mock 1",
      description: "Hello this is a mock data for testing"
    },
    {
      id: 2,
      name: "Mock 2",
      description: "Hello this is a mock data for testing"
    },
    {
      id: 3,
      name: "Mock 3",
      description: "Hello this is a mock data for testing"
    },
    {
      id: 4,
      name: "Mock 4",
      description: "Hello this is a mock data for testing"
    }
  ]);

  return (
    <div>
      <div className='flex gap-7 pt-10 px-5 text-black'>
        {mockData.map((mock) => (
          <Link href={`/mock-data/${mock.id}`} key={mock.id}>
            <div className='bg-gray-200 p-5 w-fit'>
              <h1 className='text-center font-bold pb-5'>MOCK ID IS = {mock.id}</h1>
              <p className='pb-3'>NAME: {mock.name}</p>
              <p>MOCK DESCRIPTION: {mock.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default MockPage
