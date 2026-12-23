import React from "react";
import styled from "styled-components";
import {
  FaAward,
  FaBuilding,
  FaCode,
  FaMapMarkerAlt,
  FaCalendarAlt,
} from "react-icons/fa";
import ProfilePhoto from "../Assets/ranjith_profile_circle.png";

const EXPERIENCES = [
  {
    company: "Truleeinnovate Consulting Services Pvt. Ltd.",
    role: "Associate Software Developer (Full Stack)",
    duration: "Mar 2024 – Nov 2026",
    location: "Bengaluru, India • Full-Time",
    stack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redux",
      "Zustand",
      "Razorpay",
      "Zoom API",
      "Google Meet API",
      "Monaco Editor",
      "Generative AI",
    ],
    highlights: [
      "Translated UI/UX wireframes into production-ready React.js single-page applications, building 50+ reusable components using Atomic Design principles across 4+ core platform modules.",
      "Developed and maintained REST APIs and middleware in Node.js and Express.js for interview scheduling, subscription billing, and automated notifications, with input validation before back-end submission, optimized for speed and scalability.",
      "Integrated Razorpay with full webhook handling for subscription renewals, cancellations, invoicing, and interviewer wallet payouts, processing live transactions.",
      "Integrated Zoom and Google Meet APIs for video interview scheduling, enabling automatic meeting creation and one-click join for candidates and interviewers.",
      "Designed and implemented interview workflow logic, including automated scheduling, participant management, real-time status tracking, and meeting link generation.",
      "Built resume parsing that auto-fills candidate details into the interview scheduling form, removing manual entry before each round.",
      "Integrated AI text generation to recommend role-based interview questions and matching interviewers, using role details and parsed resume data.",
      "Shipped an in-browser live coding assessment environment powered by Monaco Editor with timed test execution, candidate telemetry, and automated scoring across 1,000+ problems.",
    ],
  },
  {
    company: "Brugu Software Solutions Pvt. Ltd.",
    role: "Junior Software Developer",
    duration: "Sep 2023 – Feb 2024",
    location: "Hyderabad, India • Full-Time",
    stack: ["Node.js", "Express.js", "MSSQL", "Stored Procedures", "REST APIs"],
    highlights: [
      "Developed APIs using Node.js and Express.js for smooth communication between the server and front-end applications, improving performance and responsiveness.",
      "Led back-end work on MSSQL, writing efficient stored procedures for accurate data retrieval and manipulation, improving system performance by 5%.",
      "Collaborated with the front-end team, delivering well-documented APIs and taking part in code reviews, improving code quality and readability by 10%.",
    ],
  },
];

const About = () => {
  return (
    <section id="about">
      <h5>Get To Know</h5>
      <h2>About Me &amp; Experience</h2>

      <div className="container">
        <TopGrid>
          <ProfileCard>
            <AvatarWrap>
              <img
                src={ProfilePhoto}
                alt="Ranjith Kumar Petlu portrait"
              />
            </AvatarWrap>
            <ProfileName>Ranjith Kumar Petlu</ProfileName>
            <ProfileRole>Full Stack Developer</ProfileRole>
            <ProfileMeta>
              <span>
                <FaMapMarkerAlt /> Hyderabad, Telangana
              </span>
            </ProfileMeta>
            <ProfileStack>
              <span>React</span>
              <span>Node.js</span>
              <span>Python (FastAPI)</span>
              <span>GenAI</span>
            </ProfileStack>
          </ProfileCard>

          <SummaryContent>
            <AboutCards>
              <AboutCard>
                <FaAward className="award_icon" />
                <h5>Experience</h5>
                <small>3+ Years</small>
              </AboutCard>
              <AboutCard>
                <FaBuilding className="award_icon" />
                <h5>Companies</h5>
                <small>2 Full-Time Roles</small>
              </AboutCard>
              <AboutCard>
                <FaCode className="award_icon" />
                <h5>UI &amp; Problems</h5>
                <small>50+ Components • 1,000+ Problems</small>
              </AboutCard>
            </AboutCards>

            <SummaryText>
              Full Stack Developer with around <strong>3+ years</strong> of
              production experience building and shipping features for{" "}
              <strong>UpInterview</strong>, a live SaaS recruitment and
              interview management platform. Skilled in translating UI/UX
              wireframes into responsive React.js single-page applications,
              building 50+ reusable components with Redux and Zustand state
              management, and developing REST APIs and middleware with Node.js
              and Express.js. Hands-on with MongoDB (Mongoose), JWT
              authentication, Razorpay payment webhooks, and Zoom and Google
              Meet integrations. Also working with Python and Generative AI tools
              to add AI-assisted features to web applications.
            </SummaryText>

            <ActionsRow>
              <a href="#projects" className="btn">
                View Projects
              </a>
              <a href="#contact" className="btn btn-primary">
                Let's Talk
              </a>
            </ActionsRow>
          </SummaryContent>
        </TopGrid>

        <ExperienceWrapper>
          <ExperienceHeading>Professional Experience</ExperienceHeading>
          <ExperienceList>
            {EXPERIENCES.map((exp) => (
              <CompanyCard key={exp.company}>
                <CompanyHeader>
                  <div>
                    <CompanyRole>{exp.role}</CompanyRole>
                    <CompanyName>{exp.company}</CompanyName>
                  </div>
                  <MetaRight>
                    <MetaBadge>
                      <FaCalendarAlt /> {exp.duration}
                    </MetaBadge>
                    <MetaLocation>
                      <FaMapMarkerAlt /> {exp.location}
                    </MetaLocation>
                  </MetaRight>
                </CompanyHeader>

                <TechStack>
                  {exp.stack.map((tech) => (
                    <TechPill key={tech}>{tech}</TechPill>
                  ))}
                </TechStack>

                <HighlightList>
                  {exp.highlights.map((item, idx) => (
                    <HighlightItem key={idx}>{item}</HighlightItem>
                  ))}
                </HighlightList>
              </CompanyCard>
            ))}
          </ExperienceList>
        </ExperienceWrapper>
      </div>
    </section>
  );
};

export default About;

const TopGrid = styled.div`
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 3rem;
  align-items: center;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
    gap: 2.2rem;
  }
`;

const ProfileCard = styled.div`
  background: linear-gradient(
    160deg,
    rgba(44, 44, 108, 0.92),
    rgba(31, 31, 58, 0.96)
  );
  border: 1px solid rgba(77, 181, 255, 0.25);
  border-radius: 1.5rem;
  padding: 2rem 1.5rem;
  text-align: center;
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.3);
  max-width: 340px;
  width: 100%;
  margin: 0 auto;
`;

const AvatarWrap = styled.div`
  width: 185px;
  height: 185px;
  margin: 0 auto 1.25rem;
  border-radius: 50%;
  padding: 4px;
  background: linear-gradient(135deg, var(--color-primary), transparent);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.35);

  img {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
    object-position: center top;
    border: 3px solid var(--color-bg);
  }
`;

const ProfileName = styled.h4`
  font-size: 1.15rem;
  color: var(--color-white);
  margin-bottom: 0.2rem;
`;

const ProfileRole = styled.p`
  font-size: 0.9rem;
  color: var(--color-primary);
  margin-bottom: 1rem;
`;

const ProfileMeta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  font-size: 0.85rem;
  color: var(--color-light);
  margin-bottom: 1.1rem;

  span {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.4rem;
  }

  svg {
    color: var(--color-primary);
    flex-shrink: 0;
  }
`;

const ProfileStack = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.45rem;

  span {
    background: rgba(77, 181, 255, 0.14);
    color: var(--color-accent);
    border: 1px solid rgba(77, 181, 255, 0.3);
    padding: 0.28rem 0.72rem;
    border-radius: 2rem;
    font-size: 0.76rem;
    font-weight: 500;
    line-height: 1.2;
  }
`;

const SummaryContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.6rem;
`;

const AboutCards = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.2rem;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    gap: 0.9rem;
  }
`;

const AboutCard = styled.article`
  background-color: var(--color-bg-variant);
  padding: 1.35rem 1rem;
  border: 1px solid transparent;
  border-radius: 1rem;
  text-align: center;
  transition: var(--transition);

  &:hover {
    background: transparent;
    border-color: var(--color-primary-variant);
    transform: translateY(-3px);
  }

  .award_icon {
    color: var(--color-primary);
    margin-bottom: 0.65rem;
    font-size: 1.4rem;
  }

  h5 {
    font-size: 0.95rem;
    margin-bottom: 0.25rem;
  }

  small {
    color: var(--color-light);
    font-size: 0.8rem;
  }
`;

const SummaryText = styled.p`
  color: var(--color-light);
  font-size: 0.96rem;
  line-height: 1.75;

  strong {
    color: var(--color-white);
    font-weight: 500;
  }
`;

const ActionsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;

  @media (max-width: 600px) {
    justify-content: center;
  }
`;

const ExperienceWrapper = styled.div`
  margin-top: 4rem;
`;

const ExperienceHeading = styled.h3`
  font-size: 1.5rem;
  color: var(--color-primary);
  margin-bottom: 2rem;
`;

const ExperienceList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.8rem;
`;

const CompanyCard = styled.article`
  background: var(--color-bg-variant);
  padding: 2rem;
  border-radius: 1.25rem;
  border: 1px solid rgba(77, 181, 255, 0.16);
  border-left: 4px solid var(--color-primary);
  transition: var(--transition);

  &:hover {
    border-color: var(--color-primary-variant);
    background: rgba(44, 44, 108, 0.62);
  }

  @media (max-width: 600px) {
    padding: 1.4rem 1.2rem;
  }
`;

const CompanyHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 0.85rem 1.5rem;
  margin-bottom: 1rem;
`;

const CompanyRole = styled.h4`
  color: var(--color-white);
  font-size: 1.2rem;
  font-weight: 600;
`;

const CompanyName = styled.p`
  color: var(--color-primary);
  font-size: 0.96rem;
  font-weight: 500;
  margin-top: 0.15rem;
`;

const MetaRight = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.3rem;

  @media (max-width: 700px) {
    align-items: flex-start;
  }
`;

const MetaBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  background: rgba(77, 181, 255, 0.14);
  color: var(--color-primary);
  padding: 0.3rem 0.75rem;
  border-radius: 2rem;
  font-size: 0.8rem;
  font-weight: 500;
`;

const MetaLocation = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  color: var(--color-light);
  font-size: 0.8rem;
`;

const TechStack = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-bottom: 1.25rem;
`;

const TechPill = styled.span`
  background: rgba(31, 31, 58, 0.85);
  color: var(--color-accent);
  border: 1px solid rgba(77, 181, 255, 0.3);
  padding: 0.25rem 0.72rem;
  border-radius: 1rem;
  font-size: 0.74rem;
  font-weight: 500;
`;

const HighlightList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  padding-left: 1.15rem;
`;

const HighlightItem = styled.li`
  list-style: disc;
  color: var(--color-light);
  font-size: 0.9rem;
  line-height: 1.6;

  &::marker {
    color: var(--color-primary);
  }
`;
