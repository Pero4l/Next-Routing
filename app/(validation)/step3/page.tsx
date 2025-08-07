import React from 'react'
import Link from 'next/link'

const Page = () => {
  return (
    <div>
    <h1 className='text-5xl text-center py-5'>Validation</h1>

    <p className='text-2xl font-bold text-center pt-10'>Step 3</p>

    <div className='text-center pt-5'>
    <label htmlFor="">What's your height?</label><br />
    <input className='bg-gray-300' type="text" /><br />

    <div className='pt-5'>
    <label htmlFor="">Where's your weight?</label><br />
    <input className='bg-gray-300' type="text" />
    </div>

    <div className='pt-5'>
    <label htmlFor="">What's your skin tone?</label><br />
    <input className='bg-gray-300' type="text" />
    </div>

    <div className='flex justify-center pt-10 gap-24'>

<div>
  <Link href="/step2"><button className='bg-red-400 p-1 px-3 rounded-2xl'>Back</button></Link>
</div>

<div className=' '>
<button className='bg-green-300 p-1 px-3 rounded-2xl' >Submit</button>
</div>
</div>
    </div>

   
    
  </div>
  )
}

export default Page
