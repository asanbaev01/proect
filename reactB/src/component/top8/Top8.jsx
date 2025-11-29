import React from 'react'
import './top8.css'
import ttr from '../../assets/logo.png'
import f1 from '../../assets/f.png'
import f2 from '../../assets/m.png'
import f3 from '../../assets/v.png'
import f4 from '../../assets/i.png'
import kt1 from '../../assets/k1.png'
import kt2 from '../../assets/k2.png'



function Top8() {
  return (
    <footer className="footer">

      <div className="footer-top">
        <div className="footer-logo-box">
          <img
            className="footer-logo" src={ttr} alt="logo" />
        
  <h2 className="footer-follow">Follow us</h2>
          <div className="footer-icons">
           
          <img src={f1} alt="" />
           <img src={f2} alt="" />
            <img src={f3} alt="" />
             <img src={f4} alt="" />
          </div>
        </div>

        <hr className="footer-line" />

        <div className="footer-content">

          <div className="footer-col">
            <h3>About Us</h3>
            <p>(456) 789-12301</p>
            <p>info@modrino.co.uk</p>
            <p>South 13th street</p>
            <p>New york America</p>
            
          </div>

        
          <div className="footer-col">
            <h3>Explore</h3>
            <p>Home</p>
            <p>Blog</p>
            <p>Contact us</p>
            <p>Services</p>
          </div>

          <div className="footer-col">
            <h3>Recent News</h3>

            <div className="news-item">
              <img src={kt1} alt="" />
              <div>
                <span className="news-date">June 14, 2024</span>
                <p className="news-title">Puff pastry bliss.</p>
              </div>
            </div>

            <div className="news-item">
              <img src={kt2} alt="" />
              <div>
                <span className="news-date">June 14, 2024</span>
                <p className="news-title">Puff pastry bliss.</p>
              </div>
            </div>

          </div>

        </div>
      </div>

      <p className="footer-copy">© 2024 Bake House. All rights reserved</p>

    </footer>
  )
}

export default Top8
