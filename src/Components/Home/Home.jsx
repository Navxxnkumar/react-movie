import React from 'react'
import Header from './Navbar'
import Data from './Hero'
import Trending from './Trending'
import Top from './Toprate'
import Original from './Original'
import Footer from './Footer'
// import Toop from './Toop'

const Home = () => {
  return (
    <div>
      <Header/>
      <Data/>
      <Trending/>
      <Top/>
      <Original/>
     
      <Footer/>
      {/* <Toop/> */}
    </div>
  )
}

export default Home