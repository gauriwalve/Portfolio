import { Container, Row, Col } from "react-bootstrap";
import { FaLinkedin, FaGithub, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { useState } from "react";
import CustomButton from "../components/common/CustomButton";

export default function Contact() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  function validate() {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email || !form.email.includes("@")) newErrors.email = "Enter a valid email";
    if (!form.phone || form.phone.length !== 10) newErrors.phone = "Phone must be 10 digits";
    if (!form.message.trim()) newErrors.message = "Message cannot be empty";

    return newErrors;
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const validation = validate();

    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setLoading(true);

    try {
      const emailjs = await import("emailjs-com");

      await emailjs.default.send(
        "service_qxmva1n",
        "template_8om86dn",
        {
          name: form.name,
          email: form.email,
          phone: form.phone,
          message: form.message
        },
        "5hJANajhSnXOAKkc9"
      );

      alert("Message sent successfully!");

      setForm({
        name: "",
        email: "",
        phone: "",
        message: ""
      });

      setErrors({});
    } catch (error) {
      console.error(error);
      alert("Failed to send message.");
    }

    setLoading(false);
  }

  return (
    <Container className="contact-page">

      <h2 className="title">Contact Me</h2>

      <p className="contact-subtitle">
        Let's build something amazing together.
      </p>

      <Row className="contact-wrapper gx-5">

        {/* FORM */}
        <Col xs={12} md={8} className="contact-form-section">

          <form onSubmit={handleSubmit}>

            <input
              placeholder="Name"
              autoFocus
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            {errors.name && <p className="error">{errors.name}</p>}

            <input
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            {errors.email && <p className="error">{errors.email}</p>}

            <input
              placeholder="Phone"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
            {errors.phone && <p className="error">{errors.phone}</p>}

            <textarea
              placeholder="Message"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
            {errors.message && <p className="error">{errors.message}</p>}

            <CustomButton
              type="submit"
              variant="primary"
              loading={loading}
            >
              Send Message
            </CustomButton>

          </form>
        </Col>

        {/* CONTACT INFO */}
        <Col xs={12} lg={4} className="contact-info-section mt-4 mt-lg-0">

          <h4 className="info-title">Get In Touch</h4>

          <div className="contact-details">

            <p>
              <FaEnvelope className="me-2" />
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=gauriwalve28@gmail.com"
                target="_blank"
              >
                gauriwalve28@gmail.com
              </a>
            </p>

            <p>
              <FaLinkedin className="me-2" />
              <a href="https://linkedin.com/in/gauriwalve" target="_blank">
                linkedin.com/in/gauriwalve
              </a>
            </p>

            <p>
              <FaGithub className="me-2" />
              <a href="https://github.com/gauriwalve" target="_blank">
                github.com/gauriwalve
              </a>
            </p>

            <p>
              <FaMapMarkerAlt className="me-2" />
              <a href="https://www.google.com/maps?q=Nashik,Maharashtra" target="_blank">
                Nashik, Maharashtra
              </a>
            </p>

          </div>

        </Col>

      </Row>

    </Container>
  );
}