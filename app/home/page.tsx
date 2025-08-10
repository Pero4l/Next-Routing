'use client'

import Link from 'next/link'
import React from 'react'
import { useRouter } from 'next/navigation'
import ThemeToggle from '@/components/toggle'

const Page = () => {
    const router = useRouter()
  return (
    <div>
      <nav className='flex justify-between py-10 px-32 shadow-2xl'>
        <div>
            <h1 className='text-2xl'>Routing</h1>
        </div>

        <ul className='flex  gap-5'>
            <Link href='/about'><li>About</li></Link>
            <li>Services</li>
            <li>Contact</li>
            <li>FAQ</li>
        </ul>

        <div className='flex gap-3'>
            <button className='bg-blue-700 text-white p-1 px-4 rounded-md' onClick={() => router.push('/step1')}>Get Started</button>
            <ThemeToggle/>
        </div>
      </nav>
    </div>
  )
}

export default Page
