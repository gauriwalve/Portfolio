import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "../components/ui/ProjectCard";
import projectsData from "../data/projectsData";



export default function Projects() {


  return (

    <Container className="projects-page">

      {/* ===============================
          PAGE TITLE
      =============================== */}

      <h2 className="section-title">Projects <span className="highlight">I’ve Built</span></h2>


      {/* ===============================
          PROJECT GRID
      =============================== */}

      <Row className="g-4 mt-2">

        {projectsData.map((project, index) => (
          <Col lg={4} md={6} sm={12} key={index}>
            <ProjectCard {...project} showInfo={true} />
          </Col>
        ))}

      </Row>

    </Container>

  );
}