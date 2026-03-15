import React from 'react';
import { FiAward, FiStar } from 'react-icons/fi';
import './Accomplishments.css';

const certifications = [
  {
    issuer: "National Institute of Technology Tiruchirappalli (Version 25 Event)",
    items: [
      { name: "Certificate of Participation", link: "http://drive.google.com/file/d/1dLxEL_cGzXj9ZZQi4D6Au2P_hCrV8Oj3/view" },
      { name: "Code Detox", link: "https://drive.google.com/file/d/1SFGvcR3gMW7r3YCSR8a5ObMJOQ74syYu/view" }
    ],
    date: "Mar 2025"
  },
  {
    issuer: "AWS",
    items: [
      { name: "Cloud Clubs", link: "https://drive.google.com/file/d/1BRbW9h36QrGc42FCafS-mSqLTphEhdqs/view" }
    ],
    date: "Apr 2025"
  },
  {
    issuer: "IBM SkillsBuild",
    items: [
      { name: "Getting Started with Artificial Intelligence", link: "https://drive.google.com/file/d/1uztBJgD5--u7zn13JkZKmkB-BpKsGo9Z/view" },
      { name: "Agentic AI: From Learner to Builder - Become an AI Agent Architect", link: "https://drive.google.com/file/d/1yys_dhY2mTZeAon58ZzqgAPnHt0Mh2Tu/view" }
    ],
    date: "Aug 2025"
  },
  {
    issuer: "HULT PRIZES",
    items: [
      { name: "Auctum", link: "https://drive.google.com/file/d/1c7KpDfkeopbvMQNbxS8WR6NPY3IAuAQj/view" },
      { name: "AD-MAD", link: "https://drive.google.com/file/d/1T_mt1fzzePbF6m4MvaMs-n5kLNg5BQ0R/view" }
    ],
    date: "Mar 2025"
  },
  {
    issuer: "Smart India Hackathon",
    items: [
      { name: "Internal Hackathon", link: "https://drive.google.com/file/d/1-y7zG5KnvdWGmFuHFmcf21FNWmDieULl/view" }
    ],
    date: "Sep 2025"
  }
];

const extracurriculars = [
  "Mentor at Parmarth Social Club (09-2024 - Present)",
  "Hobby: Writing"
];

const Accomplishments = () => {
  return (
    <section id="accomplishments" className="section accomplishments-section">
      <div className="container accomplishments-container">

        <div className="ac-column">
          <h2 className="section-title" style={{ transform: "none", left: "0", textAlign: "left" }}>Certifications & Awards</h2>
          <div className="cert-list">
            {certifications.map((cert, idx) => (
              <div key={idx} className="cert-card glass">
                <div className="cert-header">
                  <h3 className="cert-issuer"><FiAward className="cert-icon" /> {cert.issuer}</h3>
                  <span className="cert-date">{cert.date}</span>
                </div>
                <ul className="cert-items">
                  {cert.items.map((item, i) => (
                    <li key={i}>
                      {item.link && item.link !== "#" ? (
                        <a href={item.link} target="_blank" rel="noreferrer" className="cert-link">
                          {item.name}
                        </a>
                      ) : (
                        item.name
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="ac-column">
          <h2 className="section-title" style={{ transform: "none", left: "0", textAlign: "left" }}>Extracurriculars</h2>
          <div className="extra-card glass">
            <ul className="extra-list">
              {extracurriculars.map((item, idx) => (
                <li key={idx}><FiStar className="extra-icon" /> {item}</li>
              ))}
            </ul>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Accomplishments;
