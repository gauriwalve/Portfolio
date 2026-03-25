// import { Container, Row, Col } from "react-bootstrap";
// import { FaLinkedin, FaGithub, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
// import { useState } from "react";
// import CustomButton from "../components/common/CustomButton";
// import { successToast, errorToast } from "../components/common/toast";
// export default function Contact() {

//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     message: ""
//   });

//   const [errors, setErrors] = useState({});
//   const [loading, setLoading] = useState(false);

//   function validate() {
//     const newErrors = {};

//     if (!form.name.trim()) newErrors.name = "Name is required";
//     if (!form.email || !form.email.includes("@")) newErrors.email = "Enter a valid email";
//     if (!form.phone || form.phone.length !== 10) newErrors.phone = "Phone must be 10 digits";
//     if (!form.message.trim()) newErrors.message = "Message cannot be empty";

//     return newErrors;
//   }

//   async function handleSubmit(e) {
//     e.preventDefault();

//     const validation = validate();

//     if (Object.keys(validation).length > 0) {
//       setErrors(validation);
//       return;
//     }

//     setLoading(true);

//     try {
//       const emailjs = await import("emailjs-com");

//       await emailjs.default.send(
//         "service_qxmva1n",
//         "template_8om86dn",
//         {
//           name: form.name,
//           email: form.email,
//           phone: form.phone,
//           message: form.message
//         },
//         "5hJANajhSnXOAKkc9"
//       );

//       alert("Message sent successfully!");

//       setForm({
//         name: "",
//         email: "",
//         phone: "",
//         message: ""
//       });

//       setErrors({});
//     } catch (error) {
//       console.error(error);
//       alert("Failed to send message.");
//     }

//     setLoading(false);
//   }

//   return (
//     <Container className="contact-page">

//       <h2 className="title">Contact Me</h2>

//       <p className="contact-subtitle">
//         Let's build something amazing together.
//       </p>

//       <Row className="contact-wrapper gx-5">

//         {/* FORM */}
//         <Col xs={12} md={8} className="contact-form-section">

//           <form onSubmit={handleSubmit}>

//             <input
//               placeholder="Name"
//               autoFocus
//               value={form.name}
//               onChange={(e) => setForm({ ...form, name: e.target.value })}
//             />
//             {errors.name && <p className="error">{errors.name}</p>}

//             <input
//               placeholder="Email"
//               value={form.email}
//               onChange={(e) => setForm({ ...form, email: e.target.value })}
//             />
//             {errors.email && <p className="error">{errors.email}</p>}

//             <input
//               placeholder="Phone"
//               value={form.phone}
//               onChange={(e) => setForm({ ...form, phone: e.target.value })}
//             />
//             {errors.phone && <p className="error">{errors.phone}</p>}

//             <textarea
//               placeholder="Message"
//               value={form.message}
//               onChange={(e) => setForm({ ...form, message: e.target.value })}
//             />
//             {errors.message && <p className="error">{errors.message}</p>}

//             <CustomButton
//               type="submit"
//               variant="primary"
//               loading={loading}
//             >
//               Send Message
//             </CustomButton>

//           </form>
//         </Col>

//         {/* CONTACT INFO */}
//         <Col xs={12} lg={4} className="contact-info-section mt-4 mt-lg-0">

//           <h4 className="info-title">Get In Touch</h4>

//           <div className="contact-details">

//             <p>
//               <FaEnvelope className="me-2" />
//               <a
//                 href="https://mail.google.com/mail/?view=cm&fs=1&to=gauriwalve28@gmail.com"
//                 target="_blank"
//               >
//                 gauriwalve28@gmail.com
//               </a>
//             </p>

//             <p>
//               <FaLinkedin className="me-2" />
//               <a href="https://linkedin.com/in/gauriwalve" target="_blank">
//                 linkedin.com/in/gauriwalve
//               </a>
//             </p>

//             <p>
//               <FaGithub className="me-2" />
//               <a href="https://github.com/gauriwalve" target="_blank">
//                 github.com/gauriwalve
//               </a>
//             </p>

//             <p>
//               <FaMapMarkerAlt className="me-2" />
//               <a href="https://www.google.com/maps?q=Nashik,Maharashtra" target="_blank">
//                 Nashik, Maharashtra
//               </a>
//             </p>

//           </div>

//         </Col>

//       </Row>

//     </Container>
//   );
// }

import { Container, Row, Col } from "react-bootstrap";
import { FaLinkedin, FaGithub, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { useState } from "react";
import CustomButton from "../components/common/CustomButton";
import { successToast, errorToast } from "../components/common/toast";

export default function Contact() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Validate single field
  function validateField(name, value) {
    let error = "";

    if (name === "name") {
      if (!value.trim()) error = "Name is required";
      else if (!/^[A-Za-z ]+$/.test(value))
        error = "Only letters allowed";
    }

    if (name === "email") {
      if (!value.trim()) error = "Email is required";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
        error = "Enter valid email";
    }

    if (name === "phone") {
      if (!value.trim()) error = "Phone is required";
      else if (!/^\d{10}$/.test(value))
        error = "Phone must be 10 digits";
    }

    if (name === "message") {
      if (!value.trim()) error = "Message is required";
    }

    return error;
  }

  // Handle input change
  function handleChange(e) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));

    const error = validateField(name, value);

    setErrors((prev) => ({
      ...prev,
      [name]: error
    }));
  }

  // Validate all fields
  function validateForm() {
    const newErrors = {};

    Object.keys(form).forEach((key) => {
      const error = validateField(key, form[key]);
      if (error) newErrors[key] = error;
    });

    return newErrors;
  }

  // Submit
  async function handleSubmit(e) {
    e.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      errorToast("Please fill correct details");
      return;
    }

    setLoading(true);

    try {
      const emailjs = await import("emailjs-com");

      await emailjs.default.send(
        "service_qxmva1n",
        "template_8om86dn",
        form,
        "5hJANajhSnXOAKkc9"
      );

      successToast("Message sent successfully!");

      setForm({
        name: "",
        email: "",
        phone: "",
        message: ""
      });

      setErrors({});
    } catch (error) {
      console.error(error);
      errorToast("Failed to send message");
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

        {/* Contact Form */}
        <Col xs={12} md={8} className="contact-form-section">

          <form onSubmit={handleSubmit}>

            {/* Name */}
            <input
              name="name"
              placeholder="Name"
              autoFocus
              value={form.name}
              onChange={handleChange}
              className={errors.name ? "input error-border" : "input"}
            />
            {errors.name && <p className="error">{errors.name}</p>}

            {/* Email */}
            <input
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              className={errors.email ? "input error-border" : "input"}
            />
            {errors.email && <p className="error">{errors.email}</p>}

            {/* Phone */}
            <input
              name="phone"
              placeholder="Mobile Number"
              value={form.phone}
              onChange={handleChange}
              className={errors.phone ? "input error-border" : "input"}
            />
            {errors.phone && <p className="error">{errors.phone}</p>}

            {/* Message */}
            <textarea
              name="message"
              placeholder="Message"
              rows="5"
              value={form.message}
              onChange={handleChange}
              className={errors.message ? "input error-border" : "input"}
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

        {/* Contact Info */}
        <Col xs={12} lg={4} className="contact-info-section mt-4 mt-lg-0">

          <h4 className="info-title">Get In Touch</h4>

          <div className="contact-details">

            <p>
              <FaEnvelope className="me-2" />
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=gauriwalve28@gmail.com"
                target="_blank"
                rel="noreferrer"
              >
                gauriwalve28@gmail.com
              </a>
            </p>

            <p>
              <FaLinkedin className="me-2" />
              <a
                href="https://linkedin.com/in/gauriwalve"
                target="_blank"
                rel="noreferrer"
              >
                linkedin.com/in/gauriwalve
              </a>
            </p>

            <p>
              <FaGithub className="me-2" />
              <a
                href="https://github.com/gauriwalve"
                target="_blank"
                rel="noreferrer"
              >
                github.com/gauriwalve
              </a>
            </p>

            <p>
              <FaMapMarkerAlt className="me-2" />
              <a
                href="https://www.google.com/maps?q=Nashik,Maharashtra"
                target="_blank"
                rel="noreferrer"
              >
                Nashik, Maharashtra
              </a>
            </p>

          </div>

        </Col>

      </Row>

    </Container>
  );
}