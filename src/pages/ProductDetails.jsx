import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const Details = () => {

  const[product, setProduct]= useState(null)
 const params = useParams()
//  console.log(params)

  const getProduct = async(id)=>{
    const response = await fetch(`https://dummyjson.com/products/${id}`)
    const data = await response.json()
    setProduct(data)
  }

  useEffect(() =>{
    getProduct(params.id)
  }, [params.id])

  if (!product){
    return(
      <div className='min-h-[90vh] p-8'>
      <h1 className='text-center font-bold text-2xl my-4 '>Loading...</h1>
    </div>
    )
  }


  return (
    <div className='min-h-[90vh] p-8'>
      <h1 className="my-6 text-center font-bold">Product Details</h1>
      <div className="border border-gray-200 p-4 rounded-md flex flex-col md:flex-row w-full">
        <div className='md:w-1/2 w-full flex  items-center justify-center'>
          <img className='h-52' src={product.thumbnail} alt="" />
        </div>
        <div className='md:w-1/2 w-full my-4 md:my-0'>
          <h1 className='text-2xl font-bold my-4'>{product.title}</h1>
           <h1 className='text-xl font-bold my-4'>price : ${product.price}</h1>
         <p className='text-sm text-gray-500 my-4'> {product.description}</p>
     <button className='w-full bg-green-500 hover:bg-green-600 text-white font-bold rounded-md p-2 cursor-pointer'>Add to card</button>
        </div>
      </div>
    </div>
  )
}

export default Details
