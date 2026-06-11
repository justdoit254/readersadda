import { FaInstagram, FaInstagramSquare, FaLinkedin, FaTwitterSquare, FaYoutube } from "react-icons/fa";
import './Footer.styles.css';
import { FaSquareXTwitter } from "react-icons/fa6";

export const Footer = () => {
  return (
    <div className='footer-section'>
      <div className="footer-layout">
        <div className="footer-left-section">
          <div className="footer-heading">
            <p className="footer-title">ReadersAdda</p>
            <p className="footer-text">Home of readers</p>
          </div>
          <div className="footer-menu">
            <div className="footer-links">
              <ul className="footer-list">
                <li className="list-item">Home</li>
                <li className="list-item">Blog</li>
                <li className="list-item">About us</li>
                <li className="list-item">Contact us</li>
              </ul>
            </div>
            <div className="footer-links">
              <ul className="footer-list">
              <li className="list-item social-icons"><FaYoutube size={30}/></li>
              <li className="list-item social-icons"><FaInstagramSquare size={30}/></li>
              <li className="list-item social-icons"><FaSquareXTwitter size={30}/></li>
              {/* <li className="list-item social-icons"><FaLinkedin size={30}/></li> */}
              </ul>
            </div>
          </div>
          <div className="footer-disclamer">
            <p className="copyright-text"><span className="copyright-symbol">&copy;</span> ReadersAdda 2024. All right reserved. Powered by Shipul</p>
          </div>
        </div>
        <div className="footer-right-section">
          {/* <div className="footer-links">
            <ul className="footer-list">
              <li className="list-item social-icons"><FaYoutube size={30}/></li>
              <li className="list-item social-icons"><FaInstagram size={30}/></li>
              <li className="list-item social-icons"><FaSquareXTwitter size={30}/></li>
            </ul>
          </div> */}
          <div>Join Adda</div>
        </div>
      </div>
    </div>
  )
}
