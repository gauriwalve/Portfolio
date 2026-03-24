// Home page (Landing Section)

import { Container, Row, Col } from "react-bootstrap";
import { lazy, Suspense } from "react";
const ProjectCard = lazy(() => import("../components/ui/ProjectCard"));
import CustomButton from "../components/common/CustomButton";
import projectsData from "../data/projectsData";
import { useNavigate } from "react-router-dom";

//Import Icons 
import { FaAtom, FaCloud, FaGithub, FaLinkedinIn, FaPalette, FaEnvelope, FaRocket } from "react-icons/fa";

const Home = () => {
  const navigate = useNavigate();

  return (
    <Container fluid>

      {/* ===== HERO SECTION ===== */}
      <p className="hero-subtitle">Welcome to my portfolio !</p>

      <h3 className="hero-title">
        Frontend Developer who builds <br />
        <span className="highlight">
          clean, scalable React apps <br />
        </span>{" "}
        that users love.
      </h3>

      <CustomButton variant="outline-light" className="mt-3 project-buttons" onClick={() => navigate("/projects")} > View Projects </CustomButton>

      <hr className="divider" />
      <Row id="home-skills" className="mt-3">
        <Col sm={6} lg={3} className="skill-item mb-3 mb-lg-0">
          <FaAtom className="me-2" size={24} color="#38bdf8" />
          3 Projects
        </Col>

        <Col sm={6} lg={3} className="skill-item mb-3 mb-lg-0">
          <FaRocket className="me-2" size={24} color="#818cf8" />
          Live Deployment
        </Col>

        <Col sm={6} lg={3} className="skill-item mb-3 mb-lg-0">
          <FaCloud className="me-2" size={24} color="#ffffff" />
          REST APIs
        </Col>

        <Col sm={6} lg={3} className="skill-item mb-3 mb-lg-0">
          <FaPalette className="me-2" size={24} color="#f59e0b" />
          Clean UI
        </Col>
      </Row>

      <hr className="divider" />

      {/* ===== PROJECT SECTION ===== */}
      <h4 className="project-heading">Featured Projects</h4>

      <Row className="mt-4">
        {projectsData.slice(0, 3).map((project, index) => (
          <Col md={4} key={index} className="mb-4">
            {/* <ProjectCard {...project} showInfo={false} /> */}
            <Suspense fallback={<div>Loading...</div>}>
              <ProjectCard {...project} showInfo={false} />
            </Suspense>
          </Col>
        ))}
      </Row>

      <hr className="divider" />
      <div className="home-contact">
        <div className="home-contact-info">
          <FaLinkedinIn size={20} className="me-2" color="#0A66C2" />
          <a
            href="https://linkedin.com/in/gauriwalve"
            target="_blank"
            rel="noopener noreferrer"
          >
            linkedin.com/in/gauriwalve
          </a>
        </div>
        <div className="home-contact-info">
          <FaEnvelope size={20} className="me-2" color="#EA4335" />
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=gauriwalve28@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            gauriwalve28@gmail.com
          </a>
        </div>

        <div className="home-contact-info">
          <FaGithub size={20} className="me-2" />
          <a
            href="https://github.com/gauriwalve"
            target="_blank"
            rel="noopener noreferrer"
          >
            github.com/gauriwalve
          </a>
        </div>
      </div>

    </Container>
  );
};

export default Home;