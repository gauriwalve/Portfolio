import { Container, Row, Col } from "react-bootstrap";
import profileImg from "../assets/images/gauri-img.webp";
import { FaHtml5, FaReact, FaLaptopCode, FaGraduationCap,  FaBookOpen, FaSchool } from "react-icons/fa";
import { SiJavascript } from "react-icons/si";

function About() {

  /* ===============================
     JOURNEY TECH STACK DATA
  ================================= */

  const journey = [
    { icon: <FaHtml5 size={40} color="#00e5ff"/>, text: "HTML & CSS" },
    { icon: <SiJavascript size={40} color="#ffd43b"/>, text: "JavaScript" },
    { icon: <FaReact size={40} color="#61dafb"/>, text: "React Development" },
    { icon: <FaLaptopCode size={40} color="#00e5ff"/>, text: "Projects & Deployment" }
  ];

  /* ===============================
     EDUCATION DATA
  ================================= */

 const education = [
  {
    icon: <FaGraduationCap size={30} color="#00e5ff" />,
    title: "Bachelor's Degree in Information Technology",
    college: "Matoshri College of Engineering & Research Centre",
    year: "2022 — 2025"
  },
  {
    icon: <FaBookOpen size={30} color="#ffd43b" />,
    title: "Diploma in Information Technology",
    college: "Matoshri Aasarabai Polytechnic",
    year: "2019 — 2022"
  },
  {
    icon: <FaSchool size={30} color="#61dafb" />,
    title: "SSC",
    college: "Madhavrao Boraste Highschool",
    year: "2018 — 2019"
  }
];


  return (
    <Container className="about-page">

      {/* ===============================
          INTRO SECTION
      ================================= */}

      <Row className="align-items-center mb-5">

        {/* Profile Image */}

        <Col md={4} className="text-center mb-4 mb-md-0">

          <img
            src={profileImg}
            alt="Gauri Walve"
            className="img-fluid rounded about-profile"
          />

        </Col>

        {/* Intro Text */}

        <Col md={8}>

          <h2 className="mb-3">Hi, I'm Gauri Walve👋</h2>

          <p>
            I'm a frontend developer specializing in React.
          </p>

          <p>
            I enjoy building modern, responsive and user-friendly
            web applications.
          </p>

          <p>
            Currently working on real-world projects and improving
            my skills to become job-ready in the IT industry.
          </p>

        </Col>

      </Row>


      {/* ===============================
          MY JOURNEY SECTION
      ================================= */}

      <h2 className="section-title">My Journey</h2>

      <Row className="g-3 mb-5">

        {journey.map((item, index) => (
          <Col xs={6} md={3} key={index}>

            <div className="journey-item text-center">

              {item.icon}

              <p className="mt-2">{item.text}</p>

            </div>

          </Col>
        ))}

      </Row>


      {/* ===============================
          EDUCATION SECTION
      ================================= */}

      <h2 className="section-title">Education</h2>

      {education.map((edu, index) => (

  <div
    className="education-card d-flex align-items-center justify-content-between"
    key={index}
  >

    <div className="d-flex align-items-center gap-3">

      {edu.icon}

      <div>

        <h5 className="mb-1">{edu.title}</h5>

        <p className="mb-0">{edu.college}</p>

      </div>

    </div>

    <span className="education-year">{edu.year}</span>

  </div>

))}
    </Container>
  );
}

export default About;