import React from 'react';
import './resume.css'; // Import the CSS file for styling

const Resume = () => {
    return (
        <div className="resume-container">
            <header className="header">
                <h1>monika.g</h1>
                <p>web developer|www.monugowda@gmail.com |8431066617</p>
            </header>

            <section className="section">
                <h2>Education</h2>
                <p>Bachelor of Science in Computer Science - triveni institute of commerce and management</p>
                <p>Graduated:2026</p>
            </section>

            <section className="section">
                <h2>Experience</h2>
                <p>no experience(fresher)</p>
                <ul>
                    <li>Developed web applications using React and Node.js</li>
                    <li>Optimized application performance, reducing load time by 30%</li>
                </ul>
            </section>

            <section className="section">
                <h2>Skills</h2>
                <ul>
                    <li>React, JavaScript, HTML, CSS</li>
                    <li>Node.js, Express, MongoDB</li>
                    <li>Git, Docker</li>
                </ul>
            </section>
        </div>
    );
};

export default Resume;