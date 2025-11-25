import { footerData } from "../data/footer";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        <div className="footer-column">
        <img src={footerData.logo} alt="logo" width={125} height={49} />
          <p className="footer-title">Follow</p>

          <div className="footer-social">
            {footerData.socialLinks.map((item, index) => (
              <a key={index} href={item.url} className="social-icon">
                {item.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="footer-column">
          <h3 className="footer-heading">Services</h3>
          <ul className="footer-list">
            {footerData.services.map((service, i) => (
              <li key={i}>{service}</li>
            ))}
          </ul>
        </div>

        <div className="footer-column">
          <h3 className="footer-heading">Contact</h3>
          <ul className="footer-list">
            <li>{footerData.contact.address}</li>
            <li>{footerData.contact.email}</li>
            <li>{footerData.contact.phone}</li>
          </ul>
        </div>

        <div className="footer-column">
          <h3 className="footer-heading">{footerData.newsletter.title}</h3>
          <p className="footer-text">{footerData.newsletter.description}</p>

          <div className="newsletter-input">
            <input type="text" placeholder="Email Address" />
            <button>Sign Up →</button>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>Copyright © 2025 Arsu. All Rights Reserved</p>

        <div className="footer-bottom-links">
          {footerData.bottomLinks.map((link, i) => (
            <a key={i} href="#">{link}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}
