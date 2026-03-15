import { 
  FaJava, FaPython, FaHtml5, FaCss3Alt, FaJs, 
  FaDatabase, FaGithub, FaCogs, FaUsers, 
  FaTools, FaLaptopCode 
} from 'react-icons/fa';
import { SiCplusplus } from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import './Skills.css';

const skillCategories = [
  {
    title: "Programming Languages",
    skills: [
      { name: "C++", icon: <SiCplusplus /> },
      { name: "Java", icon: <FaJava /> },
      { name: "Python", icon: <FaPython /> },
    ]
  },
  {
    title: "Technologies",
    skills: [
      { name: "HTML", icon: <FaHtml5 /> },
      { name: "CSS", icon: <FaCss3Alt /> },
      { name: "JavaScript", icon: <FaJs /> },
    ]
  },
  {
    title: "Core & Databases",
    skills: [
      { name: "OOPS", icon: <FaCogs /> },
      { name: "DBMS", icon: <FaDatabase /> },
      { name: "SQL", icon: <FaDatabase /> },
      { name: "OS", icon: <FaLaptopCode /> },
    ]
  },
  {
    title: "Developer Tools",
    skills: [
      { name: "VS Code", icon: <VscVscode /> },
      { name: "Git & GitHub", icon: <FaGithub /> },
      { name: "Netbeans IDE", icon: <FaTools /> },
      { name: "Canva", icon: <FaTools /> },
    ]
  },
  {
    title: "Soft Skills",
    skills: [
      { name: "Teamwork", icon: <FaUsers /> },
      { name: "Problem Solving", icon: <FaCogs /> },
      { name: "Communication", icon: <FaUsers /> },
    ]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <h2 className="section-title">My Skills</h2>
        
        <div className="skills-container">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="skill-category glass">
              <h3 className="category-title">{category.title}</h3>
              <div className="skills-grid">
                {category.skills.map((skill, i) => (
                  <div key={i} className="skill-item">
                    <div className="skill-icon">{skill.icon}</div>
                    <span className="skill-name">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
