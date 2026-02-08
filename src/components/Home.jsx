import React from 'react'
import "./Home.css";
import image1 from '../assets/thirdbg.png'
import profile from '../assets/home2.png'
import About from './About';


const Home = () => {
  return (
    <div>
      <div id="maincont" style={{ backgroundImage: `url(${image1})`, minHeight: '690px', backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}>
        <div className="armnt">
          <div className="armnttxt">
            <h2>Hi, I am Pratik Jadhav</h2>
            <h1>Web Developer</h1>
            <p>I’m a passionate Web Developer focused on building clean,<br /> responsive, and user-friendly websites. I enjoy turning <br />ideas into real-world applications using modern web  <br />technologies and best coding practices.  I’m always eager <br />to learn new tools, improve performance, and create <br /> meaningful digital experiences.</p>
            <div className="armnbtn">
              <button id='btn1' className='btnshome'>RESUME</button>
              <button id='btn2' className='btnshome'>PROJECTS</button>
            </div>
          </div>
          <img src={profile} alt="Profile" className="profile-img" />
      </div>
      </div>
        
    </div>
  )
}

export default Home