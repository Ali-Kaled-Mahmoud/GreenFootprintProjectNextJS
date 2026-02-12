import Link from 'next/link'

const NotFoundPage = () => {
    return (
        <section className='flex justify-center items-center flex-col p-12'>
            <h1 className='text-7xl text-gray-800 font-bold'>404</h1>
            <p className='text-gray-500 text-3xl mt-2 mb-5'>This page could not be found.</p>
            <Link href='/' className='text-xl underline text-green-700 hover:text-green-500'>back to hme page</Link>
        </section>
    )
}

export default NotFoundPage