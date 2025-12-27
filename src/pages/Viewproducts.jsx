import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

function Viewproducts() {

  const [product, setProduct] = useState(null)
  const { id } = useParams()

  const Bseurl = `https://dummyjson.com/products/${id}`

  const fetchapi = async () => {
    const response = await fetch(Bseurl)
    const data = await response.json()
    setProduct(data)
    console.log(data);
    
  }

  useEffect(() => {
    fetchapi()
  }, [])

 return (
  <div className="mt-29 grid grid-cols-2 gap-6">
    {product && (
      <>
        <div >
          <h1 className="font-bold text-3xl mb-5">{product.title}</h1>

          {product.images.map((img) => (
            <img
              key={img}
              src={img}
              className="w-130 h-130 mb-4"
            />
          ))}
        </div>

        <div >
          <p className="mt-4 ml-36 font-semibold">Price: ${product.price}</p>
          <p className="mt-15 mb-15 ml-36 font-bold">Brand: {product.brand}</p>
          <span className='mt-15 ml-36 font-bold'>Category:{product.category}</span>
          <p className='mt-15 ml-36 font-bold'  >availabilityStatus:{product.availabilityStatus}</p>
          <p   className='mt-15 ml-36 font-bold'>rating:{product.rating}</p>
             <p className='mt-15 ml-20 font-bold'   >Description:{product.description}</p>

             <div className='mt-9 ml-33'>
              <button className='bg-black text-white p-2 rounded-2xl cursor-pointer' >Add to Watchlist</button>
              <button className='ml-44 bg-black text-white p-2 rounded-2xl cursor-pointer'>Add to Cart</button>
             </div>

        </div>
      </>
    )}
  </div>
)

}

export default Viewproducts
