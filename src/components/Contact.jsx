import React from "react";
import "./Contact.css";
import contactImg from "../assets/contact.png"; // your new image

const Contact = () => {
  return (
    <section className="contact-section">
      <div className="contact-card">

        {/* Left */}
        <div className="contact-left">
          <h2>Contact Us</h2>

          <input type="text" placeholder="Name" />
          <input type="email" placeholder="Email" />
          <textarea placeholder="Message"></textarea>

          <button>Send Message</button>
        </div>

        {/* Right */}
        <div className="contact-right">
          <img src={contactImg} alt="Contact Illustration" />
        </div>

      </div>
    </section>
  );
};

export default Contact;
