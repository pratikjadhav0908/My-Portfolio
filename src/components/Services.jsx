import React from "react";
import "./Services.css";
import img1 from '../assets/project1.jpg'
import img2 from '../assets/project2.avif'
import img3 from '../assets/project3.png'

const projects = [
  {
    title: "CS Firm WebSite",
    desc: "Designed and developed a professional website for a Company Secretary (CS) firm.",
    img: img1,
    link: "https://github.com/pratikjadhav0908" // or live demo
  },
  {
    title: "BACE WebSite",
    desc: "Designed and developed a responsive website for Bhaktivedanta Academy for Culture and Education.",
    img: img2,
    link: "facebook.com"
  },
  {
    title: "NITI Sarthi WebSite",
    desc: "Designed and developed the NITI Sarthi website, a platform providing legal guidance and consultation.",
    img: img3,
    link: "instagram.com"
  }
];

const Services = () => {
  return (
    <section className="mywork">
      <h1 className="mywork-title">My Work</h1>

      <div className="projects-container">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <img src={project.img} alt={project.title} />

            <div className="project-overlay">
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
              <button
  className="project-btn"
  onClick={() => window.open(project.link, "_blank")}
>
  View Project
</button>
            </div>
          </div>
        ))}
      </div>

      <div className="see-more-container">
        <button className="see-more-btn" onClick={() => window.open("https://github.com/pratikjadhav0908", "_blank")}>See More</button>
      </div>
    </section>
  );
};

export default Services;
