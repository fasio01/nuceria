import { useState } from 'react'

import './App.css'
import Header from './components/Header1'
import { Routes, Route } from 'react-router-dom'



// import Footer from './components/Footer'
import Landing from './pages/Landing'
import Home from './pages/Home'

import Header2 from './components/Header2'
import Formen from './pages/Formen'
import Forwomen from './pages/Forwomen'
import Products from './pages/Products'


function App() {


  return (
    <>
      <Header2 />
      <Routes>
        <Route path='/' element={<Landing />} />
        <Route path='/home' element={<Home />} />
        <Route path='/formen' element={<Formen />} />
        <Route path='/forwomen' element={<Forwomen />} />
            <Route path='/products' element={<Products/>} />
      </Routes>

      {/* <Footer/> */}
    </>
  )
}

export default App
