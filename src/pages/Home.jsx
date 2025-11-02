import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
    return (
        <div className='min-h-[90vh] p-8 flex-col md:flex-row flex items-center justify-center'>
            <div className='p-8 w-full md:w-1/2'>
                <h1 className='text-4xl font-bold '>Shop Products Anytime</h1>
                <p className='text-sm my-2 mb-6'>24/7 Online Shopping</p>
                <Link className='bg-green-500 p-2 mt-4 text-sm text-white font-bold rounded-md hover:bg-green-600 cursor-pointer' to="/products">Browse Product</Link>
            </div>
            <div className='  w-full md:w-1/2 flex items-center justify-center'>
            <img src="https://m.media-amazon.com/images/G/31/amazonservices/Blog/What_is_an_E-commerce_business.jpg" alt="" />
            </div>
        </div>
    )
}

export default Home
