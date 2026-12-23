import React from "react";
import styled from "styled-components";
import { FiDownload, FiEye } from "react-icons/fi";
import RanjithResume from "../Assets/Ranjith_Kumar_Petlu_Resume.pdf";

const CTA = () => {
  return (
    <Wrapper>
      <div className="cta">
        <a
          href={RanjithResume}
          download="Ranjith_Kumar_Petlu_Resume.pdf"
          className="btn"
        >
          <FiDownload /> Download CV
        </a>
        <a
          href={RanjithResume}
          target="_blank"
          rel="noreferrer"
          className="btn"
        >
          <FiEye /> View Resume
        </a>
        <a href="#contact" className="btn btn-primary">
          Let's Talk
        </a>
      </div>
    </Wrapper>
  );
};

export default CTA;

const Wrapper = styled.div`
  .cta {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    padding-top: 2rem;
    gap: 1rem;
  }
`;
