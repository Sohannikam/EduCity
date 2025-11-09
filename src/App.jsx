import React from 'react'
import Navbar from './Component/Navbar/Navbar'
import Hero from './Component/Hero/Hero'
import Title from './Component/Title/Title'
import Program from './Component/Programs/Program'
import About from './Component/About/About'
import Campus from './Component/Campus/Campus'
import Testimonial from './Component/Testimonial/Testimonial'
import Contact from './Component/Contact/Contact'
import Footer from './Component/Footer/Footer'
import VideoPlayer from './Component/VideoPlayer/VideoPlayer'
import { useState } from 'react'
const App = () => {

  const [playState, setPlayState] = useState(false)

  return (
    <div>
      <Navbar/>
      <Hero/>
      <div className="container">
        <Title subTitle='Our Program' title='What we Offer'/>
        <Program/>
        <About setPlayState={setPlayState}/>
          <Title subTitle='Gallery' title='Campus Photos'/>
          <Campus/>
            <Title subTitle='Testimonail' title='What Student Says'/>
            <Testimonial/>
        <Title subTitle='Contact Us' title='Get in Touch'/>
        <Contact/>
        <Footer/>
      </div>
    <VideoPlayer playState={playState} setPlayState={setPlayState} />
    </div>
  )
}

export default App