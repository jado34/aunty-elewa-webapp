import instagramIcon from '../assets/instagram.png';
import whatsappIcon from '../assets/whatsapp.png';

const Footer = () => {
  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-col brand-col">
            <div className="footer-brand">
              <img src="/logo.png" alt="Aunty Elewa Logo" />
              <h3>Aunty Elewa Catering Services</h3>
            </div>
            <p>Authentic Nigerian cuisine prepared with love and tradition. We bring the party to your plate.</p>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4>Useful Links</h4>
            <ul className="footer-links">
              <li><a href="#">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#MenuPage">On the Menu</a></li>
              <li><a href="#contact">Contact Us</a></li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="footer-col">
            <h4>Contact Us</h4>
            <p>Address: 43 Ansarudeen Street, Ejigbo, Lagos</p>
            <p>Phone: 08123375671</p>
            <p>Email: hello@auntyelewa.com</p>

            <div className="social-links">
              <a href="#" className="social-icon" aria-label="Instagram">
                <img src={instagramIcon} alt="Instagram" width="24" height="24" style={{ borderRadius: '50%', objectFit: 'cover' }} />
              </a>
              <a href="#" className="social-icon" aria-label="WhatsApp">
                <img src={whatsappIcon} alt="WhatsApp" width="24" height="24" style={{ borderRadius: '50%', objectFit: 'cover' }} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-copyright">
            &copy; {new Date().getFullYear()} Aunty Elewa Catering Services. All rights reserved.
          </div>

          <div className="newsletter">
            <h4>Newsletter</h4>
            <p>Subscribe to get special offers.</p>
          </div>
        </div>
      </div>
      <style>{`
        .footer {
          background-color: var(--primary-light); /* Changed to light theme based on brand preference */
          color: var(--text-primary);
          padding: 5rem 0 2rem;
          border-top: 5px solid var(--primary);
        }
        .footer-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 3rem;
          margin-bottom: 3rem;
        }
        .footer-brand {
           display: flex;
           align-items: center;
           gap: 1rem;
           margin-bottom: 1rem;
        }
        .footer-brand img {
           height: 40px;
        }
        .footer-brand h3 {
           font-size: 1.1rem;
           margin: 0;
           line-height: 1.2;
        }
        .footer-col h4 {
           font-size: 1.1rem;
           margin-bottom: 1.5rem;
           color: var(--primary);
           position: relative;
           display: inline-block;
        }
        /* Small underline for headings */
        .footer-col h4::after {
           content: '';
           position: absolute;
           bottom: -5px;
           left: 0;
           width: 30px;
           height: 2px;
           background-color: var(--primary);
        }
        .footer-links {
           list-style: none;
        }
        .footer-links li {
           margin-bottom: 0.75rem;
        }
        .footer-links a {
           color: var(--text-secondary);
           transition: var(--transition);
        }
        .footer-links a:hover {
           color: var(--primary);
           padding-left: 5px;
        }
        
        .social-links {
           display: flex;
           gap: 1rem;
           margin-top: 1.5rem;
        }
        .social-icon {
           width: 36px;
           height: 36px;
           border-radius: 50%;
           background-color: var(--card-bg);
           border: 1px solid var(--border);
           display: flex;
           align-items: center;
           justify-content: center;
           color: var(--text-primary);
           transition: var(--transition);
        }
        .social-icon:hover {
           background-color: var(--primary);
           color: white;
           border-color: var(--primary);
           transform: translateY(-3px);
        }
        
        .footer-bottom {
           border-top: 1px solid rgba(0,0,0,0.05);
           padding-top: 2rem;
           display: flex;
           justify-content: space-between;
           align-items: center;
           flex-wrap: wrap;
           gap: 2rem;
        }
        .footer-copyright {
           font-size: 0.9rem;
           color: var(--text-secondary);
        }
        .newsletter h4 {
           font-size: 0.9rem;
           margin-bottom: 0.25rem;
        }
        .newsletter p {
           font-size: 0.8rem;
           color: var(--text-secondary);
        }
      `}</style>
    </footer>
  );
};

export default Footer;
