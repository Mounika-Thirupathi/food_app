import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar1 from './Components/Navbar1/Navbar1'
import Navbar2 from './Components/Navbar2/Navbar2'
import Banner1 from './Components/Banner1/Banner1'
import Category1 from './Components/Category1/Category1'
import Category2 from './Components/Category2/Category2'
import Category3 from './Components/Category3/Category3'
import Category4 from './Components/Category4/Category4'
import Trending from './Components/Trending/Trending'
import Products1 from './Components/Products1/Products1'
import Products2 from './Components/Products2/Products2'
import Products3 from './Components/Products3/Products3'
import Products4 from './Components/Products4/Products4'



function App() {


  return (
    <>
    <Navbar1/>
    <Navbar2/>
    <Banner1/>
    <Category1/>
    <Category2/>
    <Category3/>
    <Category4/>
    <Trending/>
    <Products1/>
    <Products2/>
    <Products3/>
    <Products4/>
      </>
  )
}

export default App;
