import React from "react";
import "./ThankYou.css";
import { color, motion } from "framer-motion";
import { Link } from "react-router-dom";
import git from "../assets/git.png";
import pointing from "../assets/pointing.png";
import insta from "../assets/insta.png";
import linkedin from "../assets/linkedin.png";
import leetcode from "../assets/LeetCode.svg";
const ThankYou = () => {
  return (
    // ".../public/resume.pdf"
    <div className="thankyou">
      <a href=".../public/resume.pdf">
        <button className="see" title="Checkout My Resume">
          <img className="pointer" src={pointing} alt="" />{" "}
          <span >See Resume</span>
        </button>
      </a>
      <div className="visits">
        <p>
          <b>Reach Me</b>
        </p>
        <div className="icons">
          <a href="">
            <img src={insta} title="instagram" alt="instagram" />
          </a>
          <a href="https://www.linkedin.com/in/nikhilesh-chenna-68596231b/">
            <img src={linkedin} title="linkedIn" alt="linkedin" />
          </a>
          <a href="https://leetcode.com/u/NIKHILESH_2006/">
            <img src={leetcode} title="LeetCode" alt="Leetcode" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default ThankYou;
