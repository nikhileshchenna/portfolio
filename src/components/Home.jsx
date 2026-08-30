import React from "react";
import "./Home.css";
import Navbar from "./Navbar";
import profilepic from "../assets/profilepic.jpeg";
import ThankYou from "./ThankYou";
const Home = () => {
  return (
    <div>
      <Navbar />
      <div className="Home">
        <p className="Namer">I'm Nikhilesh,</p>
        <div className="content">
          <div className="detail-card">
            <img src={profilepic} alt="" />
          </div>
          <p className="data">
            An engineering <span>student with a strong</span> interest in full-stack web
            development.<span>I am currently building</span> my skills across both <span>frontend
            and backend technologies</span>, with a focus on writing clean, functional
            code and understanding <span>how systems work end-to-end</span>.
          </p>
        </div>
      </div>
      <ThankYou/>
    </div>
  );
};

export default Home;
