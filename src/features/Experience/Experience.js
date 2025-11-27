import React from 'react';

function Experience() {
    const experiences = [
        {
            role: 'Odoo Developer',
            company: 'Escodoo',
            period: 'March 2023 - Present',
            desc: [
                'Responsible for building and customizing Odoo modules (Sales, Inventory, Accounting, MRP) to meet specific business rules.',
                'Designing integrations with external platforms via REST/JSON and webhooks for real-time synchronization.',
                'Active contribution to version migrations, ensuring tests, data backup, and PostgreSQL database performance optimization.'
            ]
        },
        {
            role: 'Web Developer Intern',
            company: 'Guarda-Mirim de Frutal',
            period: 'October 2021 - December 2022',
            desc: [
                'Assisted in the development and maintenance of web pages and back-end functionalities.',
                'Practiced version control (Git) and code reviews.',
                'Collaborated with the team to deliver continuous improvements.'
            ]
        }
    ];

    return (
        <section id="experience" className="section">
            <h2 className="section-title">PROFESSIONAL EXPERIENCE</h2>
            <div className="experience-list" style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                {experiences.map((exp, index) => (
                    <div key={index} className="experience-card" style={{
                        background: 'var(--bg-card)',
                        padding: '30px',
                        borderRadius: '4px',
                        borderLeft: '2px solid var(--primary)',
                        position: 'relative'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', marginBottom: '15px' }}>
                            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', color: 'var(--text-main)' }}>{exp.role}</h3>
                            <span style={{ color: 'var(--primary)', fontFamily: 'var(--font-mono)', fontSize: '0.9rem' }}>{exp.period}</span>
                        </div>
                        <h4 style={{ color: 'var(--secondary)', marginBottom: '20px', fontSize: '1.1rem' }}>{exp.company}</h4>
                        <ul style={{ listStyle: 'none', color: 'var(--text-muted)' }}>
                            {exp.desc.map((item, i) => (
                                <li key={i} style={{ marginBottom: '10px', paddingLeft: '20px', position: 'relative' }}>
                                    <span style={{ position: 'absolute', left: '0', color: 'var(--primary)' }}>▹</span>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Experience;
