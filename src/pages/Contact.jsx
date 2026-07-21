import "../css/Contact.css";

function Contact() {
  return (
    <section className="contact-page">
      <h1>Contact Us</h1>
      <p>We'd love to hear from you. Get in touch with Bella Vista.</p>

      <div className="contact-container">
        <form className="contact-form">
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <input type="text" placeholder="Subject" />
          <textarea placeholder="Your Message"></textarea>
          <button type="submit">Send Message</button>
        </form>

        <div className="contact-info">
          <h2>Get in Touch</h2>

          <p><strong>📍 Address:</strong> 123 Bella Vista Street, Lagos, Nigeria</p>

          <p><strong>📞 Phone:</strong> +234 8125374873</p>

          <p><strong>✉️ Email:</strong> info@bellavista.com</p>

          <p><strong>🕒 Opening Hours:</strong><br />
            Monday - Sunday<br />
            9:00 AM - 10:00 PM
          </p>

          <div className="social-links">
            <a href="#">📘</a>
            <a href="#">📷</a>
            <a href="#">🐦</a>
            <a href="#">▶️</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;