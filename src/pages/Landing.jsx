import React from 'react'
import { Link } from 'react-router-dom'

function Landing() {
  return (
    <div >

<div>
    <img className='w-full' src="https://cdn.vectorstock.com/i/500p/57/56/shopping-cart-banner-online-store-vector-42935756.jpg" alt="" />
</div>






<div className='flex text-center '>
<img className='mt-0 h-80 ' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiHeBpyZJEk_RORbYaUFd4CxCLDffr-C7P7Q&s" alt="" />     
     <div className='bg-black text-white w-full h-80 gap-9'>
<h1 className='text-white mt-33'>ShopNShop</h1>
<Link to="/products"><button className='mt-9 bg-blue-900 text-white p-4  rounded-2xl cursor-pointer'>Get Started</button></Link>



     </div>
</div>
      <div>

      </div>
    </div>
  )
}

export default Landing
