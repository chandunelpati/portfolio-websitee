import React from 'react';
import Navbar from './components/Navbar';
import ProjectCard from './components/ProjectCard';
import Footer from './components/Footer';
import profilePic from './assets/profile.jpg';
import './App.css';

function App() {
  return (
    <div className="App">
      <Navbar />
      <header id="home" className="App-header">
        <img src={profilePic} alt="Profile" className="profile-pic" />
        <h1>Hi, I'm Premchand 👋</h1>
        <p>Aspiring Web Developer | React.js | JavaScript | HTML | CSS</p>
        <p className="tagline">Fresher | Frontend Developer | Open to IT Opportunities</p>
        <a href="#contact" className="btn hire-btn">Hire Me</a>
      </header>

      <section id="about" className="about">
        <h2>About Me</h2>
        <p>
          Motivated and enthusiastic <strong>B.Tech graduate in Electrical and Electronics Engineering</strong> 
          with strong skills in <strong>web development technologies (React.js, JavaScript, HTML, CSS, Git, MySQL)</strong>. 
          Seeking an entry-level opportunity in the <strong>IT industry</strong> to apply my technical knowledge, 
          problem-solving ability, and passion for learning new technologies. 
        </p>
      </section>
      <ProjectCard
  title="My Portfolio Website"
  description="A personal portfolio built with React.js"
  link="https://github.com/chandunelpati/chandu"
/>

      <section id="skills" className="skills">
        <h2>Skills</h2>
        <ul>
          <li>React.js</li>
          <li>JavaScript (ES6+)</li>
          <li>HTML5 & CSS3</li>
          <li>Git & GitHub</li>
          <li>MySQL</li>
          <li>Basic UI/UX Understanding</li>
        </ul>
      </section>

      <section id="education" className="education">
        <h2>Education</h2>
        <div className="edu-card">
          <h3>B.Tech in Electrical and Electronics Engineering</h3>
          <p>Annamacharya Institute of Technology and Sciences, Rajampet</p>
          <p>CGPA: 82.04% | Dec 2021 – Apr 2025</p>
        </div>
        <div className="edu-card">
          <h3>Intermediate (MPC)</h3>
          <p>Narayana Junior College, Nellore</p>
          <p>Percentage: 91% | Jun 2019 – Mar 2021</p>
        </div>
        <div className="edu-card">
          <h3>Secondary School (SSC)</h3>
          <p>Sri Sai Vidyalaya High School, Rajampet</p>
          <p>GPA: 9.7/10 | Jun 2018 – Mar 2019</p>
        </div>
      </section>

      <section id="projects" className="projects">
        <h2>Projects</h2>
        <ProjectCard title="E-commerce Website" link="https://github.com/chandunelpati/ecommerce.git" description="A responsive e-commerce platform with Add-to-Cart functionality built using React.js, HTML, CSS, and JavaScript." />
        <ProjectCard title="Portfolio Website" link="https://github.com/chandunelpati/chandu.git" description="A personal portfolio showcasing skills, projects, and achievements." />
      </section>

      <section id="contact" className="contact">
        <h2>Contact Me</h2>
        <p>Email: <a href="mailto:chandhuchowdhary2024@gmail.com">chandhuchowdhary2024@gmail.com</a></p>
        <a className="btn" href="https://www.linkedin.com/in/premchand-nelapati" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a className="btn" href="https://github.com/chandunelpati" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a className="btn download-btn" href="/resume.pdf" download>Download Resume</a>
      </section>

      <Footer />

      <a href="#home" className="back-to-top">↑</a>
    </div>
  );
}

export default App;
