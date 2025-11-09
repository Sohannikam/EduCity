import React from 'react'
import './Hero.css'
import dark_arrow from '../../assets/dark-arrow.png';

const Hero = () => {
  return (
    <div className='hero container'>
        <div className="hero-text">
          <h1>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Culpa officia commodi blanditiis?</h1>
          <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Hic ratione magnam rem cum iure quos temporibus eos possimus corporis. Consequatur consectetur quo at minima dignissimos voluptatibus corrupti dolores ducimus minus.
          </p>
          <button className='btn'>Explore more <img src={dark_arrow} alt="" /></button>
        </div>
    </div>
  )
}

export default Hero