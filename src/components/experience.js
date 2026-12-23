import React from "react";
import styled from "styled-components";
import { BsPatchCheckFill } from "react-icons/bs";
import {
  FaLaptopCode,
  FaServer,
  FaDatabase,
  FaPlug,
  FaTools,
  FaPython,
  FaRobot,
} from "react-icons/fa";

const PRIMARY_GROUPS = [
  {
    title: "Frontend",
    icon: <FaLaptopCode />,
    skills: [
      "React.js (SPA)",
      "Next.js",
      "React Native",
      "React Router",
      "Redux",
      "Zustand",
      "Tailwind CSS",
      "Axios",
      "Vite",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
    ],
  },
  {
    title: "Backend",
    icon: <FaServer />,
    skills: [
      "Node.js",
      "Express.js",
      "Python",
      "FastAPI",
      "RESTful APIs",
      "Middleware Development",
      "JWT Authentication",
      "Bcrypt.js",
      "Multer",
    ],
  },
  {
    title: "Databases",
    icon: <FaDatabase />,
    skills: [
      "MongoDB",
      "Mongoose",
      "GraphQL",
      "PostgreSQL",
      "MSSQL",
      "SQLite",
      "SQL",
    ],
  },
  {
    title: "AI & Automation Tools",
    icon: <FaRobot />,
    skills: [
      "Generative AI (Prompt Engineering, LLM APIs)",
      "Agentic AI",
      "GitHub Copilot",
      "Claude Code",
      "Cursor",
    ],
  },
];

const SECONDARY_GROUPS = [
  {
    title: "Integrations",
    icon: <FaPlug />,
    skills: ["Razorpay (Webhooks)", "Zoom API", "Google Meet API", "Twilio"],
  },
  {
    title: "Tools & CI/CD",
    icon: <FaTools />,
    skills: ["Git", "GitHub", "GitHub Actions (CI/CD)"],
  },
  {
    title: "Python & Libraries",
    icon: <FaPython />,
    skills: ["Pandas", "NumPy", "Pydantic"],
  },
];

const SkillCardView = ({ group }) => (
  <SkillCard>
    <CardHeader>
      <HeaderLeft>
        <IconBox>{group.icon}</IconBox>
        <CardTitle>{group.title}</CardTitle>
      </HeaderLeft>
      <CountBadge>{group.skills.length}</CountBadge>
    </CardHeader>

    <SkillsList>
      {group.skills.map((skill) => (
        <SkillItem key={skill}>
          <BsPatchCheckFill className="check_icon" />
          <span>{skill}</span>
        </SkillItem>
      ))}
    </SkillsList>
  </SkillCard>
);

const Experience = () => {
  return (
    <section id="experience">
      <h5>What Skills I Have</h5>
      <h2>Technical Skills</h2>
      <SkillsWrapper className="container">
        <TwoColGrid>
          {PRIMARY_GROUPS.map((group) => (
            <SkillCardView key={group.title} group={group} />
          ))}
        </TwoColGrid>

        <ThreeColGrid>
          {SECONDARY_GROUPS.map((group) => (
            <SkillCardView key={group.title} group={group} />
          ))}
        </ThreeColGrid>
      </SkillsWrapper>
    </section>
  );
};

export default Experience;

const SkillsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const TwoColGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
  align-items: stretch;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 1.25rem;
  }
`;

const ThreeColGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  align-items: stretch;

  @media (max-width: 1024px) and (min-width: 641px) {
    grid-template-columns: repeat(2, 1fr);

    > :last-child {
      grid-column: 1 / -1;
    }
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    gap: 1.25rem;
  }
`;

const SkillCard = styled.article`
  background: var(--color-bg-variant);
  padding: 1.65rem 1.75rem;
  border-radius: 1.25rem;
  border: 1.5px solid rgba(77, 181, 255, 0.14);
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  transition: var(--transition);

  &:hover {
    border-color: var(--color-primary-variant);
    background: rgba(44, 44, 108, 0.56);
    transform: translateY(-3px);
  }

  @media (max-width: 600px) {
    padding: 1.35rem 1.2rem;
  }
`;

const CardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-bottom: 0.85rem;
  border-bottom: 1px solid rgba(77, 181, 255, 0.16);
`;

const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

const IconBox = styled.span`
  width: 38px;
  height: 38px;
  border-radius: 0.7rem;
  background: rgba(77, 181, 255, 0.14);
  color: var(--color-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.05rem;
  flex-shrink: 0;
`;

const CardTitle = styled.h3`
  margin: 0;
  text-align: left;
  font-size: 1.08rem;
  font-weight: 600;
  color: var(--color-white);
`;

const CountBadge = styled.span`
  background: rgba(31, 31, 58, 0.75);
  color: var(--color-primary);
  border: 1px solid rgba(77, 181, 255, 0.25);
  min-width: 28px;
  height: 26px;
  padding: 0 0.5rem;
  border-radius: 2rem;
  font-size: 0.75rem;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;

const SkillsList = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
  align-content: flex-start;
  gap: 0.65rem;
`;

const SkillItem = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.42rem;
  background: rgba(31, 31, 58, 0.75);
  border: 1px solid rgba(77, 181, 255, 0.22);
  padding: 0.42rem 0.85rem;
  border-radius: 2rem;
  font-size: 0.84rem;
  line-height: 1.25;
  color: var(--color-white);
  transition: var(--transition);

  .check_icon {
    color: var(--color-primary);
    font-size: 0.85rem;
    flex-shrink: 0;
  }

  &:hover {
    border-color: var(--color-primary);
    background: rgba(77, 181, 255, 0.14);
  }
`;
