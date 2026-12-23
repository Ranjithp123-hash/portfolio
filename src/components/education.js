import React from "react";
import styled from "styled-components";
import { FaGraduationCap, FaTrophy } from "react-icons/fa";

const EDUCATION = [
  {
    degree: "B.Tech",
    institution: "JNTUK Affiliated College, Andhra Pradesh",
    score: "CGPA: 7.0",
    year: "2022",
  },
  {
    degree: "Diploma",
    institution: "Aditya Engineering College, Andhra Pradesh",
    score: "61%",
    year: "2019",
  },
];

const Education = () => {
  return (
    <section id="education">
      <h5>Academic Background &amp; Recognition</h5>
      <h2>Education &amp; Achievements</h2>
      <Grid className="container">
        <Panel>
          <PanelTitle>
            <FaGraduationCap /> Education
          </PanelTitle>
          <Timeline>
            {EDUCATION.map((item) => (
              <EduItem key={item.degree}>
                <EduHeader>
                  <h4>{item.degree}</h4>
                  <YearBadge>{item.year}</YearBadge>
                </EduHeader>
                <p>{item.institution}</p>
                <ScoreText>{item.score}</ScoreText>
              </EduItem>
            ))}
          </Timeline>
        </Panel>

        <Panel>
          <PanelTitle>
            <FaTrophy /> Achievements
          </PanelTitle>
          <AchievementCard>
            <TrophyIcon>
              <FaTrophy />
            </TrophyIcon>
            <div>
              <h4>TCS CodeVita Season 10</h4>
              <p>
                Achieved <strong>Global Rank 5200</strong> among programmers
                competing worldwide.
              </p>
            </div>
          </AchievementCard>
        </Panel>
      </Grid>
    </section>
  );
};

export default Education;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1.25fr 1fr;
  gap: 2rem;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const Panel = styled.div`
  background: var(--color-bg-variant);
  border-radius: 1.5rem;
  padding: 2rem;
  border: 1.5px solid rgba(77, 181, 255, 0.15);
  transition: var(--transition);

  &:hover {
    border-color: var(--color-primary-variant);
    background: rgba(44, 44, 108, 0.56);
  }

  @media (max-width: 600px) {
    padding: 1.4rem 1.2rem;
  }
`;

const PanelTitle = styled.h3`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  margin-bottom: 1.5rem;
  font-size: 1.2rem;
`;

const Timeline = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
`;

const EduItem = styled.div`
  background: rgba(31, 31, 58, 0.65);
  padding: 1.2rem 1.35rem;
  border-radius: 1rem;
  border-left: 3px solid var(--color-primary);

  p {
    color: var(--color-light);
    font-size: 0.9rem;
    margin-top: 0.35rem;
  }
`;

const EduHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;

  h4 {
    color: var(--color-white);
    font-size: 1.05rem;
    font-weight: 600;
  }
`;

const YearBadge = styled.span`
  background: rgba(77, 181, 255, 0.16);
  color: var(--color-primary);
  padding: 0.2rem 0.7rem;
  border-radius: 2rem;
  font-size: 0.78rem;
  font-weight: 500;
`;

const ScoreText = styled.span`
  display: inline-block;
  margin-top: 0.45rem;
  color: var(--color-accent);
  font-size: 0.85rem;
  font-weight: 500;
`;

const AchievementCard = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 1.1rem;
  background: rgba(31, 31, 58, 0.65);
  padding: 1.5rem;
  border-radius: 1rem;
  border-left: 3px solid #ffd166;

  h4 {
    color: var(--color-white);
    font-size: 1.05rem;
    font-weight: 600;
    margin-bottom: 0.35rem;
  }

  p {
    color: var(--color-light);
    font-size: 0.9rem;
    line-height: 1.6;
  }

  strong {
    color: #ffd166;
    font-weight: 600;
  }
`;

const TrophyIcon = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: rgba(255, 209, 102, 0.14);
  color: #ffd166;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3rem;
  flex-shrink: 0;
`;
