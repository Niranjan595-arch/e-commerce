import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function Allproducts() {
    const[store,setstore]=useState([])

    const Bseurl="https://dummyjson.com/products"

    const getapi=async()=>{

        const response= await fetch(Bseurl)
        const data= await response.json()
        
        setstore(data.products)
        console.log(data.products);
        
        
        

        




    }


    useEffect(()=>{
        getapi()

    },[])

    
  return (
    <div>



        <div className='grid grid-cols-3 p-28 gap-9 '>

            {store.map((item,i)=>{

                return(


                    <div className='border border-black gap-9 text-center p-5' key={item.id}>
                        <h1>  {item.title}</h1>
                        <img src={item.images[0]} alt="" />
   <Link to={`/viewproducts/${item.id}`}>           <button className='bg-red-700 text-white p-3 rounded-2xl cursor-pointer'>But Now</button></Link>                        





                    </div>
                )
            })}
        </div>
      
    </div>
  )
}

export default Allproducts
