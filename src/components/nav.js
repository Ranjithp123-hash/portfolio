import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { AiOutlineHome, AiOutlineUser } from "react-icons/ai";
import { BiBook, BiMessageSquareDetail, BiCodeBlock } from "react-icons/bi";
import { FaGraduationCap } from "react-icons/fa";

const NAV_ITEMS = [
  { href: "#home", label: "Home", icon: <AiOutlineHome /> },
  { href: "#about", label: "About & Experience", icon: <AiOutlineUser /> },
  { href: "#experience", label: "Skills", icon: <BiBook /> },
  { href: "#projects", label: "Projects", icon: <BiCodeBlock /> },
  { href: "#education", label: "Education", icon: <FaGraduationCap /> },
  { href: "#contact", label: "Contact", icon: <BiMessageSquareDetail /> },
];

const Nav = () => {
  const [activeNav, setActiveNav] = useState("#home");

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.querySelector(item.href)
    ).filter(Boolean);

    if (!("IntersectionObserver" in window) || sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.05 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <Navigation aria-label="Primary navigation">
      {NAV_ITEMS.map((item) => (
        <a
          key={item.href}
          href={item.href}
          aria-label={item.label}
          title={item.label}
          onClick={() => setActiveNav(item.href)}
          className={activeNav === item.href ? "active" : ""}
        >
          {item.icon}
        </a>
      ))}
    </Navigation>
  );
};

export default Nav;

const Navigation = styled.nav`
  background: rgba(18, 18, 38, 0.72);
  width: max-content;
  padding: 0.65rem 1.4rem;
  z-index: 100;
  position: fixed;
  left: 50%;
  transform: translateX(-50%);
  bottom: 1.5rem;
  display: flex;
  gap: 0.75rem;
  border-radius: 3rem;
  border: 1px solid rgba(77, 181, 255, 0.2);
  backdrop-filter: blur(15px);
  -webkit-backdrop-filter: blur(15px);
  font-size: 1.2rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);

  a {
    background: transparent;
    padding: 0.55rem;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--color-light);
    transition: var(--transition);
  }

  a:hover {
    background: rgba(77, 181, 255, 0.18);
    color: var(--color-white);
  }

  a.active {
    color: var(--color-bg);
    background: var(--color-primary);
  }

  @media (max-width: 600px) {
    padding: 0.55rem 0.9rem;
    gap: 0.35rem;
    font-size: 1.05rem;
    bottom: 1rem;

    a {
      padding: 0.45rem;
    }
  }
`;
