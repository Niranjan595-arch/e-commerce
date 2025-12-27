import React from 'react'
import Navbar from './components/Navbar'
import {  Routes ,Route} from 'react-router-dom'
import Landing from './pages/Landing'
import Allproducts from './pages/Allproducts'
import Viewproducts from './pages/Viewproducts'
import Footer from './components/Footer'

function App() {
  return (
    <div>

      <Navbar/>

      <Routes>

<Route  path='/'  element={<Landing/>}/>
<Route  path='/products'  element={<Allproducts/>}/>
<Route  path='/viewproducts/:id'  element={<Viewproducts/>}/>



      </Routes>
      <Footer/>
    </div>
  )
}

export default App
