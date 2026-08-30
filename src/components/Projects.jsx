import React from "react";
import Navbar from "./Navbar";
import { Link } from "react-router-dom";
import "./Projects.css";
import projects from "../projectDetails.js";
import git from "../assets/git.png";

const Projects = () => {
  const Projects = projects;
  return (
    <div>
      <Navbar />
      <h1>projects</h1>
      <div className="Projects-page">
        {Projects.map((project, id) => (
          <div className="project" key={id}>
            <h2>{project.name}</h2>
            <p>{project.Description}</p>
            <h5>Tech stack Used</h5>
            <ul className="stack">
              {project.TechStack.map((stack) => (
                <li>{stack}</li>
              ))}
            </ul>
            <p>
              {" "}
              {project.Link && (
                <a href={project.Link}>
                  <button>Go to Website</button>
                </a>
              )}
            </p>
            <a href={project.Github}>
              <img src={git} alt="" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
