import React from "react";
import { ArrowUpRight, Award, Wrench } from "lucide-react";
import Footer from "../components/footer";
import "./Workshops.css";

const REGISTRATION_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSfIMpxAAjTyZmbVHIM68d7YXZGAmFkuYM11yE6fjN0PNfoELg/viewform";

const workshops = [
  {
    name: "Drone",
    description: "Learn how drones work and get hands-on with flying them.",
  },
  {
    name: "Welding",
    description: "Learn the basics of joining metal parts safely.",
  },
  {
    name: "CNC Lathe",
    description: "Turn raw stock into precise round parts on a computer-controlled lathe.",
  },
  {
    name: "CNC Laser Cutting",
    description: "Go from a 2D design to a laser-cut part in sheet material.",
  },
  {
    name: "3D Printing",
    description: "Prepare a model, slice it and print it on our 3D printers.",
  },
];

const RegisterLink = ({ className, children, label }) => (
  <a
    className={className}
    href={REGISTRATION_URL}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
  >
    {children} <ArrowUpRight aria-hidden="true" size={16} />
  </a>
);

const Workshops = () => {
  return (
    <div className="workshops-page">
      <main className="workshops-content">
        <div className="workshops-ambient-glow workshops-ambient-glow-top" />
        <div className="workshops-ambient-glow workshops-ambient-glow-bottom" />
        <div className="workshops-ring workshops-ring-top" aria-hidden="true" />
        <div className="workshops-ring workshops-ring-top-small" aria-hidden="true" />
        <div className="workshops-ring workshops-ring-bottom" aria-hidden="true" />
        <div className="workshops-ring workshops-ring-bottom-dotted" aria-hidden="true" />

        <header className="workshops-hero">
          <Wrench aria-hidden="true" className="workshops-hero-icon" />
          <h1>WORKSHOPS</h1>
          <p>SCIEnT Workshop 2026</p>
          <span>
            Hands-on sessions to explore drones, welding, CNC machines and 3D printing, with guidance
            and help from SCIEnT.
          </span>
          <div className="workshops-perks">
            <Award aria-hidden="true" size={18} />
            Certificates and goodies will be provided
          </div>
          <RegisterLink
            className="workshops-register-button"
            label="Register for a SCIEnT workshop (Google Form, opens in a new tab)"
          >
            Register now
          </RegisterLink>
        </header>

        <section className="workshops-grid" aria-label="Workshops">
          {workshops.map(({ name, description }) => (
            <article className="workshops-card" key={name}>
              <div className="workshops-card-body">
                <span className="workshops-card-label">Workshop</span>
                <h2>{name}</h2>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </section>

        <section className="workshops-howto" aria-label="How to register">
          <h2>How to register</h2>
          <p>
            Fill in the registration form and choose the workshop you want to attend. It asks for
            your name, roll number, department and phone number (preferably WhatsApp).
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Workshops;
