import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <div className='footer' id='footer'>
      <div className="footer-content">
        <div className="footer-content-left">
          <img src={"../../src/assets/logo.png"} alt="" />
          <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquid, non. Saepe laudantium magnam quisquam unde ea debitis atque, necessitatibus, distinctio perferendis reiciendis architecto deserunt assumenda, maiores voluptatem dolores similique quam?</p>
          <div className="footer-social-icons">
            <img src="../../src/assets/facebook_icon.png" alt="" />
            <img src="../../src/assets/twitter_icon.png" alt="" />
            <img src="../../src/assets/linkedin_icon.png" alt="" />
          </div>
        </div>
        <div className="footer-content-center">
          <h2>COMPANY</h2>
          <ul>
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>
        <div className="footer-content-right">
          <h2>GET IN TOUCH</h2>
          <li>+1-212-456-7890</li>
          <li>contact@tomato.com</li>
        </div>
      </div>
      <hr />
      <p className="footer-copyright">copyright 2025 © Tomato.com - All Right Reserved.</p>
    </div>
  )
}

export default Footer