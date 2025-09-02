import React from 'react'
import './style.css'
import ScrollText from './ScrollText'
import CircularCarousel from '../sections/CircularCarousel'

export default function Main() {
  return (
      <div>
          
          <div className="container-fluid gx-0">
              <div className="row main-row1 gx-0">
                  <div className="col-lg-3"></div>
                  <div className="col-lg-6">
                      
                      <div className="marquee-container">
                        <div className="marquee">
                            <span>Branding</span>
                            <span>UI/UX Design</span>
                            <span>Web Design</span>
                            <span>Graphic Design</span>
                            <span>Product Design</span>
                            <span>Branding</span>
                            <span>UI/UX Design</span>
                            <span>Web Design</span>
                              
                            <span>Branding</span>
                            <span>UI/UX Design</span>
                            <span>Web Design</span>
                            <span>Graphic Design</span>
                            <span>Product Design</span>
                            <span>Branding</span>
                            <span>UI/UX Design</span>
                            <span>Web Design</span>
                        </div>
                      </div>

                      <div className="hero-text">
                          <h1 id='heading-text'>World-class design whenevr you need it.</h1>
                          <p id='heading-para'>A monthly design subscription for startups, creators, and teams who need work done without the wait.</p>
                      </div>

                      <div className="hero-button">
                          {/* <button id='btn1'>See Pricing</button> */}
                          {/* <button id='btn2'>Book 15-min intro call</button> */}
                      </div>

                      {/* Call to action button */}
        <div className="main-cta">
          <img
            src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=40&h=40&fit=crop"
            alt="Consultant"
          />
          <div>
            <p>Book a 15-min intro call</p>
            <p>
              <span className="main-dot"></span> Available now
            </p>
          </div>
        </div>
     

                  </div>
                  <div className="col-lg-3"></div>
              </div>

              <div className="row scroll-row gx-0">
                  <ScrollText></ScrollText>
              </div>

              <div className="row scroll-row gx-0">
                    <CircularCarousel></CircularCarousel>
              </div>

          </div>

    </div>
  )
}
