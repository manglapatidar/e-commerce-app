import React from 'react'

const Navbar = () => {
    return (
        <nav className='shadow-xl bg-green-500 flex items-center justify-between p-2 px-8'>
            <a href="/"><h1 className='text-lg font-bold text-white'>My.store</h1></a>
            <ul className='flex space-x-4 md:space-x-10'>
                <li>
                    <a href="/products">Products</a>
                </li>
                <li>
                    <a href="/cart">Cart</a>
                </li>
                {/* <li>
            <a href="/products">Login</a>
          </li>
          <li>
            <a href="/products">Register</a>
          </li> */}
            </ul></nav>
    )
}

export default Navbar
