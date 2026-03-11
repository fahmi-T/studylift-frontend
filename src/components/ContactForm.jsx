import { useState } from "react";
import contact from "../assets/contactus.png";
import "../css/contactForm.css";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const validate = (form) => {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!form.emailInput.checkValidity())
      newErrors.email = "Enter a valid email address";

    if (!form.subject.trim()) newErrors.subject = "Subject is required";
    if (!form.message.trim()) newErrors.message = "Message is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = {
      ...formData,
      emailInput: e.target.email
    };

    if (!validate(form)) {
      setSuccess("");
      return;
    }

    setSuccess("✔ Message sent successfully!");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="contact">
      <div className="container">
        <div className="section-header text-center">
          <h3>Get In Touch</h3>
          <h2>Contact for any query</h2>
        </div>

        <div className="contact-img">
          <img src={contact} alt="Contact" />
        </div>

        <div className="contact-form">
          {success && <div className="success-msg">{success}</div>}

          <form onSubmit={handleSubmit} noValidate>
            <div className="control-group">
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-control"
                placeholder="Your Name"
              />
              <small>{errors.name}</small>
            </div>

            <div className="control-group">
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                className="form-control"
                placeholder="Your Email"
              />
              <small>{errors.email}</small>
            </div>

            <div className="control-group">
              <input
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="form-control"
                placeholder="Subject"
              />
              <small>{errors.subject}</small>
            </div>

            <div className="control-group">
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="form-control"
                placeholder="Message"
              />
              <small>{errors.message}</small>
            </div>

            <button className="btn btn-custom" type="submit">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
