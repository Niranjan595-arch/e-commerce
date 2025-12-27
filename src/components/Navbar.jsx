import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <div className='bg-gray-900 w-full fixed top-0 left-0 h-20 gap-4 flex  text-white text-center'>

<h1 className='mt-7 font-bold text-2xl   ml-13'>ShopNShop</h1>
<Link to="/"><button className='mt-8 cursor-pointer ml-9'>Home</button></Link>
<Link to="/products"><button className='mt-8  cursor-pointer  ml-9'>View All Products</button></Link>      
    </div>
  )
}

export default Navbar
