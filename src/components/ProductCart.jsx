import React from 'react'
import { Link } from 'react-router-dom'

const ProductCart = ({ product }) => {
  return (
    <Link to={`/products/${product.id}`}>
     <div className='hover:scale-110 bg-white cursor-pointer duration-150 hover:shad0w-xl flex flex-col items-center justify-center space-y-3 border border-gray-300 rounded-md shadow-sm p-4'>
          <img className='h-40 ' src={product.thumbnail} alt="" />
        <h1 className='font-bold text-sm text-center'>{product.title}</h1>
        <h2 className='text-xl font-semibold'>Price: ${product.price}</h2>
        {/* <Link to={"/products/123"} className=' absolute bottom-0 bg-green-500 hover:bg-green-700 cursor-pointer text-sm text-white text-center p-2 w-1/2 rounded-md'>View Product</Link> */}
        </div>
    </Link>
  )
}

export default ProductCart
