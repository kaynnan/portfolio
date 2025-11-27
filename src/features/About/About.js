import React from 'react';

function About() {
    return (
        <section id="about" className="section">
            <h2 className="section-title">ABOUT ME</h2>
            <div style={{
                background: 'var(--bg-card)',
                padding: '40px',
                borderRadius: '4px',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                lineHeight: '1.8',
                color: 'var(--text-muted)'
            }}>
                <p style={{ marginBottom: '20px' }}>
                    I am an experienced <strong style={{ color: 'var(--primary)' }}>Solutions Architect and Full-Stack OCA Developer</strong>, with a robust focus on Open Source.
                    I dedicate myself to expanding and enhancing the Odoo ecosystem through full-stack development, refactoring, and maintenance of essential modules.
                </p>
                <p style={{ marginBottom: '20px' }}>
                    My main expertise includes the complex <strong style={{ color: 'var(--secondary)' }}>Brazilian Localization (l10n_br)</strong>, where I act as a specialist in critical projects such as banking integration (CNAB).
                    I am committed to strictly following OCA coding standards, applying tests, and actively participating in code reviews.
                </p>
                <p>
                    Beyond the Odoo universe, I have solid experience (3-5 years) with <strong style={{ color: 'var(--text-light)' }}>PHP, MySQL, and Web Design</strong>, developing robust and scalable web applications.
                    I also explore the world of IoT with vehicular automation projects using ESP32 and C++.
                </p>
            </div>
        </section>
    );
}

export default About;
