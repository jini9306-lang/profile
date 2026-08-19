import React from 'react'
import '../css/hero.css'

const Hero = () => {
  return (
    <section className="hero">
      <div className="inner">

        <div className="hero_text">
          <h1 className="hero_name ko">
            <p className='ko'>김진희</p>
            <p className='en'>JINHEE KIM</p>
          </h1>

          <h2 className="hero_title en">
            WEB PUBLISHER
            <br />
            FRONT-END DEVELOPER
          </h2>

          <h3 className="hero_desc ko">
            웹을 만들고, 움직임을 더합니다.
          </h3>
        </div>

        {/* <div className="hero_image">
          <img src="" alt="김진희 포트폴리오 대표 이미지" />
        </div> */}

      </div>
    </section>
  )
}

export default Hero
