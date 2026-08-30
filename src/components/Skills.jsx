import React, { useState, useEffect } from "react";
import Navbar from "./Navbar";
import "./Skills.css";
import { Link } from "react-router-dom";
import ThankYou from "./ThankYou";
import arrow from "../assets/arrow.png";
const About = () => {
  const skills = [
    "Java",
    "Python",
    "JavaScript",
    "SQL",
    "Numpy",
    "Pandas",
    "HTML",
    "CSS",
    "React",
    "TypeScript",
  ];
  const [visibleSkills, setVisibleSkills] = useState([]);
  useEffect(() => {
    skills.forEach((skill, i) => {
      setTimeout(
        () => {
          setVisibleSkills((visibleSkills) => [...visibleSkills, skill]);
        },
        500 + i * 500,
      );
    });
  }, []);
  return (
    <div>
      <Navbar />
      <div className="skills-page">
        <div className="anime">
          <h2>Skills</h2>
          <div className="skills"></div>
        </div>
        <div className="skills-list">
          {visibleSkills.map((skill, index) => (
            <div>
              <li key={index}>{skill}</li> <br />
            </div>
          ))}
        </div>
      </div>
      
    </div>
  );
};

export default About;
