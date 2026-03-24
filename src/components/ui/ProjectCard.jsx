// Reusable Project Card Component
// Displays project image, title and technology stack

import { Card } from "react-bootstrap";
import CustomButton from "../common/CustomButton";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

const ProjectCard = ({
  title,
  tech,
  image,
  liveLink,
  githubLink,
  projectInfo,
  showInfo = true
}) => {
  return (
    <Card className="project-card">
      <Card.Img
        variant="top"
        src={image}
        alt={title}
        loading="lazy"
      />

      <Card.Body>
        <Card.Title>{title}</Card.Title>
        <Card.Text>{tech}</Card.Text>

        {/* Live Demo Button */}
        <div className="project-buttons">
          <CustomButton
            variant="info"
            size="sm"
            as="a"
            href={liveLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaExternalLinkAlt size={16} className="me-2" />
            Preview
          </CustomButton>

          <CustomButton
            variant="dark"
            size="sm"
            as="a"
            href={githubLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub size={16} className="me-2" />
            GitHub
          </CustomButton>
        </div>
        {showInfo && (
          <ul className="project-info">
            {projectInfo.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        )}
      </Card.Body>
    </Card>
  );
};

export default ProjectCard;