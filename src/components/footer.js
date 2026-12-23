import React from "react";
import styled from "styled-components";
import { FaLinkedinIn, FaGithub, FaGlobe, FaPhoneAlt } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import { FiInstagram } from "react-icons/fi";

const Footer = () => {
  return (
    <FooterSection id="footer">
      <FooterLogo href="#home">Ranjith Kumar Petlu</FooterLogo>
      <FooterRole>
        Full Stack Developer • React.js | Node.js | Express.js | MongoDB |
        Python (FastAPI)
      </FooterRole>
      <FooterContactLine>
        <a href="tel:+918897353839">
          <FaPhoneAlt /> +91 8897353839
        </a>
        <span>•</span>
        <a href="mailto:ranjithkumarp908@gmail.com">
          <MdOutlineEmail /> ranjithkumarp908@gmail.com
        </a>
      </FooterContactLine>

      <PermaLinks>
        <li>
          <a href="#home">Home</a>
        </li>
        <li>
          <a href="#about">About &amp; Experience</a>
        </li>
        <li>
          <a href="#experience">Skills</a>
        </li>
        <li>
          <a href="#projects">Projects</a>
        </li>
        <li>
          <a href="#education">Education</a>
        </li>
        <li>
          <a href="#contact">Contact</a>
        </li>
      </PermaLinks>

      <FooterSocials>
        <a
          rel="noreferrer"
          target="_blank"
          href="https://www.linkedin.com/in/ranjith-kumar-petlu"
          aria-label="LinkedIn"
          title="LinkedIn"
        >
          <FaLinkedinIn />
        </a>
        <a
          rel="noreferrer"
          target="_blank"
          href="https://github.com/Ranjithp123-hash"
          aria-label="GitHub"
          title="GitHub"
        >
          <FaGithub />
        </a>
        <a
          rel="noreferrer"
          target="_blank"
          href="https://portfolio-xvgh.onrender.com"
          aria-label="Portfolio"
          title="Portfolio"
        >
          <FaGlobe />
        </a>
        <a
          href="tel:+918897353839"
          aria-label="Call"
          title="Call +91 8897353839"
        >
          <FaPhoneAlt />
        </a>
        <a
          rel="noreferrer"
          href="mailto:ranjithkumarp908@gmail.com"
          aria-label="Email"
          title="Email"
        >
          <MdOutlineEmail />
        </a>
        <a
          rel="noreferrer"
          target="_blank"
          href="https://www.instagram.com/ran_jith___kum_ar?igsh=MjhkeDl5Z2Rjc293"
          aria-label="Instagram"
          title="Instagram"
        >
          <FiInstagram />
        </a>
      </FooterSocials>

      <FooterCopy>
        <small>
          &copy; {new Date().getFullYear()} Ranjith Kumar Petlu. All Rights
          Reserved.
        </small>
      </FooterCopy>
    </FooterSection>
  );
};

export default Footer;

const FooterSection = styled.footer`
  background-color: var(--color-primary);
  padding: 3rem 1.5rem 6rem;
  text-align: center;
  font-size: 0.95rem;
  margin-top: 6rem;
  color: var(--color-bg);
`;

const FooterLogo = styled.a`
  font-size: 1.9rem;
  font-weight: 600;
  color: var(--color-bg);
  display: inline-block;
  margin-bottom: 0.35rem;

  &:hover {
    color: var(--color-bg);
    opacity: 0.85;
  }
`;

const FooterRole = styled.p`
  font-size: 0.86rem;
  color: rgba(31, 31, 58, 0.82);
  margin-bottom: 0.85rem;
`;

const FooterContactLine = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.65rem 1rem;
  margin-bottom: 2rem;
  font-size: 0.9rem;
  font-weight: 500;

  a {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    color: var(--color-bg);
  }

  a:hover {
    color: var(--color-white);
  }

  span {
    color: rgba(31, 31, 58, 0.55);
  }

  @media (max-width: 600px) {
    flex-direction: column;
    gap: 0.4rem;

    span {
      display: none;
    }
  }
`;

const PermaLinks = styled.ul`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 1.8rem;
  margin: 0 auto 2.2rem;

  a {
    color: var(--color-bg);
    font-weight: 500;
  }

  a:hover {
    color: var(--color-white);
  }

  @media (max-width: 600px) {
    flex-direction: column;
    gap: 0.9rem;
  }
`;

const FooterSocials = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.9rem;
  margin-bottom: 2rem;

  a {
    background-color: var(--color-bg);
    color: var(--color-white);
    width: 40px;
    height: 40px;
    border-radius: 0.6rem;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 1.05rem;
    border: 1.5px solid transparent;
  }

  a:hover {
    background: transparent;
    color: var(--color-bg);
    border-color: var(--color-bg);
  }
`;

const FooterCopy = styled.div`
  color: var(--color-bg);
  font-size: 0.85rem;
`;
