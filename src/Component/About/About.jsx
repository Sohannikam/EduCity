import React from 'react'
import about_img from '../../assets/about.png'
import play_icon from '../../assets/play-icon.png'
import './About.css'
const About = ({setPlayState}) => {
  return (
    <div className='aboutpage'>
        
        <div className="about-left">
            <img src={about_img} alt="" className='about-img'/>
            <img src={play_icon} alt="" className='play-icon' onClick={()=>{setPlayState(true)}}/>
        </div>
                <div className="about-right">
                    <h3>About University</h3>
                    <h2>Nurturing Tommorows leaders today</h2>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis corporis omnis a possimus autem reiciendis quo eligendi voluptatum sint harum?</p>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod vero quae modi. Illo est, commodi enim voluptatem eum aliquam officia.</p>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo accusantium excepturi impedit, delectus fugiat consequatur nesciunt quam ipsa at. Ratione inventore aliquid, at similique omnis ad ullam accusantium! Doloribus, sunt?</p>
                </div>

    </div>
  )
}

export default About