import React from 'react';

function Skills() {
    const skills = [
        { name: 'Odoo & OCA', icon: '⚙️', desc: 'Solutions Architect, Brazilian Localization (l10n_br), CNAB, Code Review.' },
        { name: 'Python & Django', icon: '🐍', desc: 'Robust Backend, Automation, Scripting, and Data Processing.' },
        { name: 'PHP & Web Design', icon: '💻', desc: '3-5 years exp. Fullstack Web Development, Responsive Interface Creation.' },
        { name: 'MySQL & PostgreSQL', icon: '🗄️', desc: '3-5 years exp. Data Modeling, Query Optimization, High Performance.' },
        { name: 'IoT & Embedded', icon: '🔌', desc: 'ESP32, C++, Vehicular Automation, Embedded Web Servers.' },
        { name: 'DevOps & Cloud', icon: '☁️', desc: 'AWS, Docker, CI/CD, Git, Agile Methodologies (Scrum).' },
    ];

    return (
        <section id="skills" className="section">
            <h2 className="section-title">TECHNICAL ARSENAL</h2>
            <div className="skills-grid">
                {skills.map((skill, index) => (
                    <div key={index} className="skill-card">
                        <div className="skill-icon">{skill.icon}</div>
                        <h3 className="skill-name">{skill.name}</h3>
                        <p className="skill-desc">{skill.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Skills;
