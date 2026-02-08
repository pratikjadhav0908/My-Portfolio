import React, { useState } from 'react'
import "./About.css"
import aboutimg from '../assets/about2.png'

const About = () => {
    const [activeTab, setActiveTab] = useState("skills");
  return (
    <div>
      <div className="Aboutus">
        <div className="aboutcont">
          <img src={aboutimg} alt="" />
          <div className="aboutxt">
          <h1>About Me</h1>
          <p id='aboutxtp'>I am a dedicated Web Developer with a strong front-end foundation <br />
            and an interest in building complete web solutions. I enjoy real-world  <br />projects that improve my problem-solving skills and focus on writing <br /> clean, maintainable code through continuous learning.</p>
          <button>Read More</button>
          <section className="about section" id="about">
      
      {/* Tabs */}
      <div className="about-tabs">
        <span
          className={activeTab === "skills" ? "tab active" : "tab"}
          onClick={() => setActiveTab("skills")}
        >
          Skills
        </span>

        <span
          className={activeTab === "experience" ? "tab active" : "tab"}
          onClick={() => setActiveTab("experience")}
        >
          Experience
        </span>

        <span
          className={activeTab === "education" ? "tab active" : "tab"}
          onClick={() => setActiveTab("education")}
        >
          Education
        </span>
      </div>

      {/* Content */}
      <div className="about-content">
        {activeTab === "skills" && (
          <div>
            <h3>Frontend</h3>
            <p>HTML , CSS , JavaScript , React</p>
            <h3>Backend</h3>
            <p>Node.js , Express.js , Rest APIs , MySQL , MongoDB</p>
            <h3>Coding Languages</h3>
            <p>C , C++ , Python , JAVA</p>
          </div>
        )}

        {activeTab === "experience" && (
          <div>
            <h3> Internship - CS Firm Website Development, Virtual</h3>
            <p>Developed a responsive website for a CS firm using React and CSS. Collaborated with <br />  a team of developers to analyze requirements and implement UI.</p>
            <h3> Internship - SaiKet Systems, Virtual</h3>
            <p>A web development internship provides hands-on experience, improves coding skills, <br />  builds real-world projects, and prepares interns for professional industry challenges.</p>
          </div>
        )}

        {activeTab === "education" && (
          <div>
            <h3>Degree</h3>
            <p>B.E. Computer Engineering - Primpri Chinchwad Colllege Of Engineering And Research, Ravet</p>
          </div>
        )}
      </div>

    </section>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About