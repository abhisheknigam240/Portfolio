import React from 'react';
import './Education.css';

const educationData = [
  {
    institution: "Institute of Engineering and Technology, Lucknow",
    degree: "Master of Computer Application (MCA) - YGPA - 8.20",
    date: "2024 - 2026",
    location: "Lucknow, Uttar Pradesh"
  }
];

const Education = () => {
  return (
    <section id="education" className="section education-section">
      <div className="container">
        <h2 className="section-title">Education</h2>
        
        <div className="timeline">
          {educationData.map((edu, idx) => (
            <div key={idx} className="timeline-item glass">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <h3 className="institution">{edu.institution}</h3>
                  <span className="date">{edu.date}</span>
                </div>
                <h4 className="degree">{edu.degree}</h4>
                <p className="location">{edu.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
