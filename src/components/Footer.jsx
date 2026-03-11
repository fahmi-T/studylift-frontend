import { useState } from "react";
import "../css/footer.css";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!e.target.email.checkValidity()) {
      setMessage("Please enter a valid email address");
      return;
    }

    setMessage("✔ Subscribed successfully!");
    setEmail("");
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="row">

          {/* Contact */}
          <div className="col-lg-3 col-md-6">
            <div className="footer-contact">
              <h2>Contact Us</h2>

              <a href="tel:+918714474660">
                <p><i className="fa fa-phone"></i> +91-8714474660</p>
              </a>

              <a href="mailto:fahminiyas143@gmail.com">
                <p><i className="fa fa-envelope"></i> fahminiyas143@gmail.com</p>
              </a>

              <div className="footer-social">
                <a href="https://github.com/fahmi-T"><i className="fab fa-github"></i></a>
                <a href="https://facebook.com"><i className="fab fa-facebook-f"></i></a>
                <a href="https://instagram.com"><i className="fab fa-instagram"></i></a>
                <a href="https://youtube.com"><i className="fab fa-youtube"></i></a>
                <a href="https://linkedin.com"><i className="fab fa-linkedin-in"></i></a>
              </div>
            </div>
          </div>

          {/* Popular Links */}
          <div className="col-lg-3 col-md-6">
            <div className="footer-link">
              <h2>Popular Links</h2>
              <a href="/about">About Us</a>
              <a href="/contact">Contact Us</a>
              <a href="/event">Popular Causes</a>
              <a href="/event">Upcoming Events</a>
              <a href="#">Latest Blog</a>
            </div>
          </div>

          {/* Useful Links */}
          <div className="col-lg-3 col-md-6">
            <div className="footer-link">
              <h2>Useful Links</h2>
              <a href="#">Terms of use</a>
              <a href="#">Privacy policy</a>
              <a href="#">Cookies</a>
              <a href="#">Help</a>
              <a href="#">FAQs</a>
            </div>
          </div>

          {/* Newsletter */}
          <div className="col-lg-3 col-md-6">
            <div className="footer-newsletter">
              <h2>Newsletter</h2>

              <form onSubmit={handleSubmit} noValidate>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Email goes here"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />

                <button className="btn btn-custom" type="submit">
                  Submit
                </button>

                {message && <p className="newsletter-msg">{message}</p>}
                <h6>Don't worry, we don't spam!</h6>
              </form>
            </div>
          </div>

        </div>
      </div>

      <div className="copyright">
        <div className="container">
          <p>
            &copy; <span>THE STUDYLIFT</span> | 2024, All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
