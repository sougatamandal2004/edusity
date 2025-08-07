import React, { useRef } from 'react'
import './Testimonials.css'
import next_icon from '../../assets/next-icon.png'
import back_icon from '../../assets/back-icon.png'
import user_1 from '../../assets/user-1.png'
import user_2 from '../../assets/user-2.png'
import user_3 from '../../assets/user-3.png'
import user_4 from '../../assets/user-4.png'

const Testimonials = () => {

    const slider = useRef()
    let tx = 0;

    const slideForward = () => {
        if(tx > -50){
            tx -= 25;
        }
        slider.current.style.transform = `translateX(${tx}%)`
    }
    const slideBackward = () => {
        if(tx < 0){
            tx += 25;
        }
        slider.current.style.transform = `translateX(${tx}%)`
    }

  return (
    <div className='testimonials'>
      <img src={next_icon} alt="" className='next-btn' onClick={slideForward} />
      <img src={back_icon} alt="" className='back-btn' onClick={slideBackward} />
      <div className="slider">
        <ul ref={slider}>
            <li>
                <div className="slide">
                    <div className="user-info">
                        <img src={user_1} alt="" />
                        <div>
                            <h3>William Jackson</h3>
                            <span>Edusity, USA</span>
                        </div>
                    </div>
                    <p>Choosing to pursue my degree at Edusity was one of the best decisions I've ever made. The supportive cimmunity, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations.</p>
                </div>
            </li>
            <li>
                <div className="slide">
                    <div className="user-info">
                        <img src={user_2} alt="" />
                        <div>
                            <h3>Nitin Jangir</h3>
                            <span>Google, INDIA</span>
                        </div>
                    </div>
                    <p>"My experience at Edusity is great and memorable. The mentors at Edusity helped us enhance my academic and interpersonal skills. I am thankful to Training & Placement cell for providing a platform to enhance my skills and an opportunity to showcase them. In the last I am saying that The World is here at Edusity."</p>
                </div>
            </li>
            <li>
                <div className="slide">
                    <div className="user-info">
                        <img src={user_3} alt="" />
                        <div>
                            <h3>Ellyse</h3>
                            <span>TCS, INDIA</span>
                        </div>
                    </div>
                    <p>“It was a great experience studying at Edusity, a memory to cherish for lifetime. Being a global education hub It gave me an opportunity to meet different kind of people from around the world and learnt many things from them and upgrade my skills. Overall it was a great experience and lifetime memory at Edusity.”</p>
                </div>
            </li>
            <li>
                <div className="slide">
                    <div className="user-info">
                        <img src={user_4} alt="" />
                        <div>
                            <h3>John Farnandes</h3>
                            <span>Think & Learn (BYJUs), INDIA</span>
                        </div>
                    </div>
                    <p>Great experience from Edusity.Being a global education hub It gave me an opportunity to meet different kind of people from around the world and learnt many things from them and upgrade my skills. You get a lot of opportunities. Work hard to get it. Be prepared for everything. Maintain your attendance.</p>
                </div>
            </li>
        </ul>
      </div>
    </div>
  )
}

export default Testimonials
