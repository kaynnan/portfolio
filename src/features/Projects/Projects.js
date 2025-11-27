import React from 'react';

function Projects() {
    const projects = [
        {
            title: 'OCA Contribution & BR Localization',
            tech: ['Odoo', 'Python', 'l10n_br', 'CNAB'],
            desc: 'Solutions Architect and active contributor to the Odoo Community Association. Specialist in Brazilian Localization, working on critical projects like l10n_br_cnab_structure for precise banking integration. Focus on code quality, unit tests, and rigorous community standards.',
            link: '#',
        },
        {
            title: 'IoT Vehicular Automation (ESP32)',
            tech: ['C++', 'ESP32', 'WebSocket', 'HTML/JS'],
            desc: 'Remote ignition control and real-time monitoring system via WiFi. The ESP32 acts as an embedded web server, managing relays for a safe start sequence and voltage sensors. Responsive interface with asynchronous communication (AJAX/JSON).',
            link: '#',
        },
        {
            title: 'Smart Parking Management',
            tech: ['PHP', 'MySQL', 'Web Design'],
            desc: 'Robust web application for parking space management and dynamic pricing. Complex business logic for time-based tariff calculation, parameterizable rules, and real-time occupancy control. Focus on data integrity and financial reporting.',
            link: '#',
        },
    ];

    return (
        <section id="projects" className="section">
            <h2 className="section-title">FEATURED PROJECTS</h2>
            <div className="projects-grid">
                {projects.map((project, index) => (
                    <div key={index} className="project-card">
                        <div className="project-image" style={{
                            background: 'linear-gradient(135deg, var(--bg-card) 0%, rgba(5, 5, 16, 0.9) 100%)',
                            borderBottom: '1px solid rgba(255,255,255,0.05)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '3rem'
                        }}>
                            {index === 0 ? '🌐' : index === 1 ? '🚗' : '🅿️'}
                        </div>
                        <div className="project-content">
                            <h3 className="project-title">{project.title}</h3>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '15px', fontSize: '0.9rem', lineHeight: '1.6' }}>{project.desc}</p>
                            <div className="project-tech">
                                {project.tech.map((t, i) => (
                                    <span key={i} className="tech-tag">{t}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Projects;
