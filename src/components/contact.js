import React, { useRef, useState } from "react";
import styled from "styled-components";
import { MdOutlineEmail, MdLocationOn } from "react-icons/md";
import { FaWhatsapp, FaLinkedin, FaPhoneAlt } from "react-icons/fa";

const Contact = () => {
  const form = useRef();
  const [status, setStatus] = useState("");

  const sendEmail = async (e) => {
    e.preventDefault();
    setStatus("sending");

    const formData = new FormData(form.current);
    formData.append("access_key", "f91cbc50-c8a4-416f-bb6b-d135eb10e07b");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setStatus("success");
        e.target.reset();
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <section id="contact">
      <h5>Get In Touch</h5>
      <h2>Contact Me</h2>
      <ContactContainer className="container">
        <ContactOptions>
          <ContactOption>
            <MdOutlineEmail className="contact_option_icon" />
            <h4>Email</h4>
            <h5>ranjithkumarp908@gmail.com</h5>
            <a
              rel="noreferrer"
              href="mailto:ranjithkumarp908@gmail.com"
              target="_blank"
            >
              Send a message
            </a>
          </ContactOption>
          <ContactOption>
            <FaPhoneAlt className="contact_option_icon" />
            <h4>Phone / Call</h4>
            <h5>+91 8897353839</h5>
            <a href="tel:+918897353839">Call Now</a>
          </ContactOption>
          <ContactOption>
            <FaWhatsapp className="contact_option_icon" />
            <h4>WhatsApp</h4>
            <h5>+91 8897353839</h5>
            <a
              rel="noreferrer"
              href="https://wa.me/918897353839"
              target="_blank"
            >
              Send a message
            </a>
          </ContactOption>
          <ContactOption>
            <FaLinkedin className="contact_option_icon" />
            <h4>LinkedIn</h4>
            <h5>ranjith-kumar-petlu</h5>
            <a
              rel="noreferrer"
              href="https://www.linkedin.com/in/ranjith-kumar-petlu"
              target="_blank"
            >
              Connect on LinkedIn
            </a>
          </ContactOption>
          <ContactOption>
            <MdLocationOn className="contact_option_icon" />
            <h4>Location</h4>
            <h5>Hyderabad, Telangana</h5>
          </ContactOption>
        </ContactOptions>

        <Form ref={form} onSubmit={sendEmail}>
          <StyledInput
            type="text"
            name="name"
            placeholder="Your Full Name"
            required
          />
          <StyledInput
            type="email"
            name="email"
            placeholder="Your Email"
            required
          />
          <StyledTextarea
            name="message"
            rows="7"
            placeholder="Your Message"
            required
          />
          <button
            type="submit"
            className="btn btn-primary"
            disabled={status === "sending"}
          >
            {status === "sending" ? "Sending..." : "Send Message"}
          </button>
          {status === "success" && (
            <StatusMessage className="success">
              Message sent successfully!
            </StatusMessage>
          )}
          {status === "error" && (
            <StatusMessage className="error">
              Failed to send. Please try again.
            </StatusMessage>
          )}
        </Form>
      </ContactContainer>
    </section>
  );
};

export default Contact;

const ContactContainer = styled.div`
  width: 68%;
  display: grid;
  grid-template-columns: 36% 58%;
  gap: 6%;
  align-items: start;

  @media (max-width: 1024px) {
    width: var(--container-width-md);
    grid-template-columns: 1fr;
    gap: 2.2rem;
  }

  @media (max-width: 600px) {
    width: var(--container-width-sm);
  }
`;

const ContactOptions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
`;

const ContactOption = styled.article`
  background: var(--color-bg-variant);
  padding: 1.25rem;
  border-radius: 1.2rem;
  border: 1.5px solid rgba(77, 181, 255, 0.14);
  transition: var(--transition);
  text-align: center;
  word-break: break-word;

  &:hover {
    background: transparent;
    border-color: var(--color-primary-variant);
  }

  .contact_option_icon {
    font-size: 1.55rem;
    color: var(--color-primary);
    margin-bottom: 0.45rem;
  }

  h4 {
    font-size: 0.98rem;
  }

  h5 {
    font-size: 0.85rem;
    color: var(--color-light);
    font-weight: 400;
    margin-top: 0.2rem;
  }

  a {
    font-size: 0.84rem;
    margin-top: 0.65rem;
    display: inline-block;
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
`;

const StyledInput = styled.input`
  width: 100%;
  padding: 1.1rem 1.2rem;
  border-radius: 0.6rem;
  background: rgba(44, 44, 108, 0.25);
  border: 1.5px solid var(--color-primary-variant);
  color: var(--color-white);
  font-size: 0.96rem;
  transition: var(--transition);

  &::placeholder {
    color: var(--color-light);
  }

  &:focus {
    border-color: var(--color-primary);
    background: rgba(44, 44, 108, 0.4);
  }
`;

const StyledTextarea = styled.textarea`
  width: 100%;
  padding: 1.1rem 1.2rem;
  border-radius: 0.6rem;
  background: rgba(44, 44, 108, 0.25);
  border: 1.5px solid var(--color-primary-variant);
  color: var(--color-white);
  font-size: 0.96rem;
  resize: vertical;
  transition: var(--transition);

  &::placeholder {
    color: var(--color-light);
  }

  &:focus {
    border-color: var(--color-primary);
    background: rgba(44, 44, 108, 0.4);
  }
`;

const StatusMessage = styled.p`
  text-align: center;
  padding: 0.5rem;
  border-radius: 0.5rem;
  font-size: 0.92rem;

  &.success {
    color: #81e685;
  }

  &.error {
    color: #ff7b7b;
  }
`;
