import React from "react";
import styled from "styled-components";
import { MdLocationOn } from "react-icons/md";
import CTA from "./CTA";
import ProfilePhoto from "../Assets/ranjith_profile_circle.png";
import HeaderSocial from "./headerSocial";

const Header = () => {
  return (
    <Wrapper>
      <div id="home" className="container header_container">
        <Greeting>Hello, I'm</Greeting>
        <h1>Ranjith Kumar Petlu</h1>
        <RoleSubtitle>
          Full Stack Developer | React.js • Node.js • Express.js • MongoDB •
          Python (FastAPI)
        </RoleSubtitle>
        <LocationTag>
          <MdLocationOn /> Hyderabad, Telangana &nbsp;•&nbsp; 3+ Years
          Experience
        </LocationTag>

        <CTA />
        <HeaderSocial />

        <PhotoFrame>
          <PhotoRing>
            <img
              className="profile_img"
              src={ProfilePhoto}
              alt="Ranjith Kumar Petlu — Full Stack Developer"
            />
          </PhotoRing>
        </PhotoFrame>

        <Scroll href="#contact" className="scroll_down">
          Scroll Down
        </Scroll>
      </div>
    </Wrapper>
  );
};

export default Header;

const Wrapper = styled.header`
  min-height: 100vh;
  padding: 4.5rem 0 3rem;
  display: flex;
  align-items: center;
  overflow: hidden;

  .header_container {
    text-align: center;
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  @media (max-width: 768px) {
    min-height: auto;
    padding: 3.5rem 0 2.5rem;
  }
`;

const Greeting = styled.h5`
  color: var(--color-light);
  font-size: 1rem;
  letter-spacing: 0.05em;
  margin-bottom: 0.35rem;
`;

const RoleSubtitle = styled.h5`
  color: var(--color-primary);
  font-size: 1.05rem;
  font-weight: 400;
  margin-top: 0.6rem;
  max-width: 42rem;

  @media (max-width: 600px) {
    font-size: 0.92rem;
  }
`;

const LocationTag = styled.p`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  margin-top: 0.5rem;
  color: var(--color-light);
  font-size: 0.88rem;

  svg {
    color: var(--color-primary);
    font-size: 1.05rem;
  }
`;

const PhotoFrame = styled.div`
  margin-top: 2.8rem;
  display: flex;
  justify-content: center;
  align-items: center;

  @media (max-width: 600px) {
    margin-top: 2.2rem;
  }
`;

const PhotoRing = styled.div`
  width: 290px;
  height: 290px;
  border-radius: 50%;
  padding: 6px;
  background: linear-gradient(
    135deg,
    var(--color-primary),
    rgba(77, 181, 255, 0.2),
    #7ed0ff
  );
  box-shadow: 0 20px 55px rgba(0, 0, 0, 0.45),
    0 0 38px rgba(77, 181, 255, 0.22);
  transition: var(--transition);

  &:hover {
    transform: translateY(-4px) scale(1.015);
    box-shadow: 0 24px 65px rgba(0, 0, 0, 0.5),
      0 0 50px rgba(77, 181, 255, 0.35);
  }

  .profile_img {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
    object-position: center top;
    background: var(--color-bg);
    border: 4px solid var(--color-bg);
  }

  @media (max-width: 600px) {
    width: 230px;
    height: 230px;
  }
`;

const Scroll = styled.a`
  position: absolute;
  right: -2.3rem;
  bottom: 4.5rem;
  transform: rotate(90deg);
  font-weight: 300;
  font-size: 0.9rem;
  letter-spacing: 0.06em;

  @media (max-width: 768px) {
    display: none;
  }
`;
