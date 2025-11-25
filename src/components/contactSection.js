export default function ContactSection() {
  return (
    <section className="contact-section">
      <div className="contact-container">
        <div className="contact-image">
          <img
            src="/images/contact.png"
          
            alt="Contact Us"
          />
        </div>

        <div className="contact-form">
          <div className="big-text">CALL</div>
          <img src="/images/curve.png" className="line-contact" />
          <h2>
            Ready to Work Together <br />
            In New Projects ?
          </h2>

          <input type="text" placeholder="Your Name*" />
          <input type="email" placeholder="Your Email*" />
          <textarea rows="4" placeholder="Your Message*"></textarea>

          <button>Send Message</button>
        </div>
      </div>
    </section>
  );
}
