"use client"

import Link from 'next/link'

interface ErrorPageProps {
  error: Error,
  reset: () => void,
}

const ErrorPage = ({ error, reset }: ErrorPageProps) => {
  return (
    <div className='pt-7 text-center'>
      <div className='text-3xl text-red-600 font-semibold'>Something is wrong</div>
      <h2 className='text-gray-700 my-3 text-xl'>Error message: {error.message}</h2>
      <button onClick={() => reset} className='bg-green-700 hover:bg-green-500 text-white font-bold py-2 px-4 rounded-full'>Try again</button>
      <Link href="/" className='text-xl underline text-green-700 block mt-6 hover:text-green-500'>back to home page</Link>
    </div>
  )
}

export default ErrorPage