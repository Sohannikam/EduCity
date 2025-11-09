import React, { useRef } from 'react'
import './Testimonial.css'
import next_icon from '../../assets/next-icon.png'
import prev_icon from '../../assets/back-icon.png'
import user1 from '../../assets/user-1.png'
import user2 from '../../assets/user-2.png'
import user3 from '../../assets/user-3.png'
import user4 from '../../assets/user-4.png'



const Testimonial = () => {

    const slider = useRef();
    let tx=0;

    const slideForward = () =>{
        if(tx > -50)
        {
            tx -= 25;
        }

        slider.current.style.transform = `translateX(${tx}%)`
    }

    const slideBackwarad = () =>{
        
         if(tx < 0)
        {
            tx += 25;
        }

        slider.current.style.transform = `translateX(${tx}%)`
    }

  return (
    <div className='testimonials'>
        <img src= {next_icon} alt="" className='next-btn' onClick={slideForward}/>
        <img src={prev_icon} alt="" className='back-btn' onClick={slideBackwarad}/>

        <div className="slider">
            <ul ref={slider}>
                <li>
                    <div className="slide">
                        <div className="user-info">
                            <img src={user1} alt="" />
                            <div>
                                <h3>William Jackson</h3>
                                <span>Edusity, USA</span>
                            </div>
                        </div>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore libero nulla sed voluptatem vitae nisi quaerat. Quae at eum et.</p>
                    </div>
                </li>
                  <li>
                    <div className="slide">
                        <div className="user-info">
                            <img src={user2} alt="" />
                            <div>
                                <h3>William cory</h3>
                                <span>Edusity, USA</span>
                            </div>
                        </div>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore libero nulla sed voluptatem vitae nisi quaerat. Quae at eum et.</p>
                    </div>
                </li>
                  <li>
                    <div className="slide">
                        <div className="user-info">
                            <img src={user3} alt="" />
                            <div>
                                <h3>William harrie</h3>
                                <span>Edusity, USA</span>
                            </div>
                        </div>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore libero nulla sed voluptatem vitae nisi quaerat. Quae at eum et.</p>
                    </div>
                </li>
                  <li>
                    <div className="slide">
                        <div className="user-info">
                            <img src={user4} alt="" />
                            <div>
                                <h3>sam Jackson</h3>
                                <span>Edusity, USA</span>
                            </div>
                        </div>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore libero nulla sed voluptatem vitae nisi quaerat. Quae at eum et.</p>
                    </div>
                </li>
            </ul>
        </div>
    </div>
  )
}

export default Testimonial