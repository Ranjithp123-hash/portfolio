import React from "react";
import styled from "styled-components";
import { BsLinkedin, BsGithub, BsInstagram } from "react-icons/bs";
import { MdOutlineEmail } from "react-icons/md";

const HeaderSocial = () => {
  return (
    <Wrapper>
      <div className="header_socials">
        <a
          rel="noreferrer"
          href="https://www.linkedin.com/in/ranjith-kumar-petlu"
          target="_blank"
          aria-label="LinkedIn"
          title="LinkedIn"
        >
          <BsLinkedin />
        </a>
        <a
          rel="noreferrer"
          href="https://github.com/Ranjithp123-hash"
          target="_blank"
          aria-label="GitHub"
          title="GitHub"
        >
          <BsGithub />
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
          href="https://www.instagram.com/ran_jith___kum_ar?igsh=MjhkeDl5Z2Rjc293"
          target="_blank"
          aria-label="Instagram"
          title="Instagram"
        >
          <BsInstagram />
        </a>
      </div>
    </Wrapper>
  );
};

export default HeaderSocial;

const Wrapper = styled.div`
  .header_socials {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.9rem;
    position: absolute;
    left: 0;
    bottom: 2.5rem;
    font-size: 1.2rem;

    a {
      display: flex;
      padding: 0.25rem;
    }

    @media (max-width: 768px) {
      display: none;
    }
  }

  .header_socials::after {
    content: "";
    width: 1px;
    height: 2.2rem;
    background: var(--color-primary);
  }
`;
