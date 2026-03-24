import { Container, Row, Col } from "react-bootstrap";
import {
  FaHtml5,
  FaCss3,
  FaJs,
  FaReact,
  FaBootstrap,
  FaGit,
  FaGithub,
  FaCode
} from "react-icons/fa";
import { SiRedux, SiPostman } from "react-icons/si";

export default function Skills() {
  return (<Container fluid>

    {/* ======================
     FRONTEND SKILLS
  ====================== */}

    <h3 className="title mb-3">My Skills</h3>
    <p>Technologies and tools I use to build projects</p>

    <h4 className="mt-4">Frontend Development</h4>

    <Row className="g-4 mt-2">

      <Col xs={6} sm={4} md={3} lg={2}>
        <div className="skills">
          <FaHtml5 size={40} color="#E34F26" />
          <p className="mt-2">HTML</p>
        </div>
      </Col>

      <Col xs={6} sm={4} md={3} lg={2}>
        <div className="skills">
          <FaCss3 size={40} color="#1572B6" />
          <p className="mt-2">CSS</p>
        </div>
      </Col>

      <Col xs={6} sm={4} md={3} lg={2}>
        <div className="skills">
          <FaJs size={40} color="#F7DF1E" />
          <p className="mt-2">JavaScript</p>
        </div>
      </Col>

      <Col xs={6} sm={4} md={3} lg={2}>
        <div className="skills">
          <FaReact size={40} color="#61DAFB" />
          <p className="mt-2">React</p>
        </div>
      </Col>

      <Col xs={6} sm={4} md={3} lg={2}>
        <div className="skills">
          <SiRedux size={40} color="#764ABC" />
          <p className="mt-2">Redux Toolkit</p>
        </div>
      </Col>

      <Col xs={6} sm={4} md={3} lg={2}>
        <div className="skills">
          <FaBootstrap size={40} color="#7952B3" />
          <p className="mt-2">Bootstrap</p>
        </div>
      </Col>

    </Row>

    {/* ======================
     TOOLS
  ====================== */}

    <h4 className="mt-5">Development Tools</h4>

    <Row className="g-4 mt-2">

      <Col xs={6} sm={4} md={3} lg={2}>
        <div className="skills">
          <FaCode size={40} />
          <p className="mt-2">VS Code</p>
        </div>
      </Col>

      <Col xs={6} sm={4} md={3} lg={2}>
        <div className="skills">
          <FaGit size={40} color="#F05032" />
          <p className="mt-2">Git</p>
        </div>
      </Col>

      <Col xs={6} sm={4} md={3} lg={2}>
        <div className="skills">
          <FaGithub size={40} />
          <p className="mt-2">GitHub</p>
        </div>
      </Col>

      <Col xs={6} sm={4} md={3} lg={2}>
        <div className="skills">
          <SiPostman size={40} color="#FF6C37" />
          <p className="mt-2">Postman</p>
        </div>
      </Col>

    </Row>

  </Container>

  );
}
