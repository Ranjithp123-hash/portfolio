import React from "react";
import styled from "styled-components";
import { FaRocket, FaRobot } from "react-icons/fa";

const PROJECTS = [
  {
    title: "UpInterview – SaaS Recruitment and Interview Management Platform",
    badge: "Production – Live",
    icon: <FaRocket />,
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Python",
      "Razorpay",
      "Twilio",
      "JWT",
      "Redux",
      "Tailwind CSS",
      "REST APIs",
    ],
    points: [
      "Built interactive dashboards with charts and data visualizations, converting Figma wireframes into pixel-perfect React.js UIs with Atomic Design, keeping brand consistency across 50+ forms.",
      "Shipped an assessment engine with timed tests, real-time scoring, and candidate analytics, backed by a 1,000+ question bank (MCQ, Boolean, Numeric, Descriptive).",
      "Implemented middleware for API validation, error handling, and communication between the scheduling, assessment, and billing modules.",
      "Designed mobile-responsive layouts and improved performance with code splitting and lazy loading for faster load times on all devices.",
      "Extended the interview scheduling flow with AI-assisted setup: parsed candidate resumes to auto-populate scheduling fields (skills, experience, role fit) and generated role-specific interview questions and interviewer suggestions.",
    ],
  },
  {
    title: "Crypto Bot AI",
    badge: "Backend & Database",
    icon: <FaRobot />,
    tech: [
      "Node.js",
      "Express.js",
      "MSSQL",
      "Stored Procedures",
      "REST APIs",
      "SEO",
    ],
    points: [
      "Developed and maintained scalable RESTful APIs with Node.js and Express.js to support web application functionality.",
      "Designed and optimized SQL queries, stored procedures, and database schemas for MS SQL Server, improving data retrieval efficiency.",
      "Improved API response time and overall performance through query optimization and efficient coding practices.",
      "Conducted SEO research and implemented SEO-friendly optimizations—including structured metadata, semantic markup, and performance tuning—to improve search engine visibility and organic reach.",
    ],
  },
];

const Projects = () => {
  return (
    <section id="projects">
      <h5>My Recent Work</h5>
      <h2>Key Projects</h2>
      <ProjectsGrid className="container">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.title}>
            <ProjectTop>
              <IconBox>{project.icon}</IconBox>
              <Badge $live={project.badge.includes("Live")}>
                {project.badge}
              </Badge>
            </ProjectTop>
            <ProjectTitle>{project.title}</ProjectTitle>

            <TechList>
              {project.tech.map((t) => (
                <TechPill key={t}>{t}</TechPill>
              ))}
            </TechList>

            <PointList>
              {project.points.map((point, idx) => (
                <PointItem key={idx}>{point}</PointItem>
              ))}
            </PointList>
          </ProjectCard>
        ))}
      </ProjectsGrid>
    </section>
  );
};

export default Projects;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`;

const ProjectCard = styled.article`
  background: var(--color-bg-variant);
  border-radius: 1.5rem;
  padding: 2rem;
  border: 1.5px solid rgba(77, 181, 255, 0.16);
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
  transition: var(--transition);

  &:hover {
    border-color: var(--color-primary);
    background: rgba(44, 44, 108, 0.56);
    transform: translateY(-4px);
    box-shadow: 0 18px 40px rgba(0, 0, 0, 0.32);
  }

  @media (max-width: 600px) {
    padding: 1.45rem 1.25rem;
  }
`;

const ProjectTop = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
`;

const IconBox = styled.div`
  width: 46px;
  height: 46px;
  border-radius: 0.9rem;
  background: rgba(77, 181, 255, 0.14);
  color: var(--color-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
`;

const Badge = styled.span`
  padding: 0.3rem 0.8rem;
  border-radius: 2rem;
  font-size: 0.76rem;
  font-weight: 500;
  background: ${(props) =>
    props.$live ? "rgba(76, 175, 80, 0.18)" : "rgba(77, 181, 255, 0.16)"};
  color: ${(props) => (props.$live ? "#81e685" : "var(--color-primary)")};
  border: 1px solid
    ${(props) =>
      props.$live ? "rgba(129, 230, 133, 0.4)" : "rgba(77, 181, 255, 0.35)"};
`;

const ProjectTitle = styled.h4`
  color: var(--color-white);
  font-size: 1.18rem;
  font-weight: 600;
  line-height: 1.4;
`;

const TechList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
`;

const TechPill = styled.span`
  background: rgba(31, 31, 58, 0.85);
  color: var(--color-accent);
  border: 1px solid rgba(77, 181, 255, 0.28);
  padding: 0.25rem 0.7rem;
  border-radius: 1rem;
  font-size: 0.74rem;
  font-weight: 500;
`;

const PointList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  padding-left: 1.15rem;
`;

const PointItem = styled.li`
  list-style: disc;
  color: var(--color-light);
  font-size: 0.89rem;
  line-height: 1.6;

  &::marker {
    color: var(--color-primary);
  }
`;
