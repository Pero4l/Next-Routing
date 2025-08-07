import Link from 'next/link'
import React from 'react'

const Page = () => {
  return (
    <div className='overflow-x-hidden'>
      <h1 className='text-5xl text-center py-5'>Validation</h1>

      <p className='text-2xl font-bold text-center pt-10'>Step 1</p>

      <div className='text-center pt-5'>
      <label htmlFor="">What's your Firstname?</label><br />
      <input className='bg-gray-300' type="text" /><br />

      <div className='pt-5'>
      <label htmlFor="">What's your Lastname?</label><br />
      <input className='bg-gray-300' type="text" />
      </div>

      <div className='pt-5'>
      <label htmlFor="">What's your Age?</label><br />
      <input className='bg-gray-300 px-11' type="date" />
      </div>

     <div className='pt-10 relative left-20'>
     <Link href='/step2'><button className='bg-green-300 p-1 px-3 rounded-2xl' >Next</button></Link>
     </div>
      </div>

     
      
    </div>
  )
}

export default Page
