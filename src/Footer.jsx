import React from "react";
import "./Footer.css";

import footerBg from "./assets/limit.png"; // ⭐ change to your image
import post2 from "./assets/lemon.png";

export default function Footer() {
  return (

    <footer
      className="footer"
      style={{ backgroundImage:`url(${footerBg})` }}
    >

      {/* OVERLAY */}
      <div className="footer-overlay"></div>


      <div className="footer-container">

        {/* COLUMN 1 */}
        <div className="footer-col">

          <h3>Contact Us</h3>

          <div className="footer-line"></div>

          <p>📍 City, Coimbatore</p>
          <p>📞 7867010289</p>
          <p>📱 (+91) 0800-123456</p>
          <p>✉️ info@example.com</p>

        </div>


        {/* COLUMN 2 */}
        <div className="footer-col">

          <h3>Recent Post</h3>
          <div className="footer-line"></div>

          <div className="recent">

            <img src={post2} alt="post"/>

            <div>
              <h4>The Background Of Bakery Now</h4>
              <span>March 25, 2020</span>
            </div>

          </div>

          <div className="recent">

            <img src={post2} alt="post"/>

            <div>
              <h4>How Bakery Can Increase Your Profit</h4>
              <span>March 25, 2020</span>
            </div>

          </div>

        </div>


        {/* COLUMN 3 */}
        <div className="footer-col">

          <h3>Quick Links</h3>
          <div className="footer-line"></div>

          <ul>
            <li>› Home</li>
            <li>› Our Menu</li>
            <li>› Blog</li>
            <li>› Contact</li>
            <li>› About</li>
            <li>› FAQ</li>
            <li>› Shop</li>
            <li>› Team</li>
          </ul>

        </div>


        {/* COLUMN 4 */}
        <div className="footer-col">

          <h3>Opening Hours</h3>
          <div className="footer-line"></div>

          <p>Our support available to help you 24 hours a day.</p>

          <div className="hours">
            <span>Monday - Friday</span>
            <span>7AM - 5PM</span>
          </div>

          <div className="hours">
            <span>Saturday</span>
            <span>10AM - 5PM</span>
          </div>

          <div className="hours">
            <span>Sunday</span>
            <span>Closed</span>
          </div>

        </div>

      </div>


      {/* BOTTOM BAR */}

      <div className="footer-bottom">

        <p>Copyright © 2025 DesignZone. All rights reserved.</p>

        <div className="bottom-links">
          <span>About Us</span>
          <span>FAQ</span>
        </div>

      </div>

    </footer>
  );
}
