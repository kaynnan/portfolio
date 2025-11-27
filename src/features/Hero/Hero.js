import React from 'react';
import Photo from '../../assets/kaynnan-photo.jpg';

function Hero() {
    return (
        <section className="hero">
            <div className="hero-content">
                <h1 className="hero-title">
                    KAYNNAN <span className="highlight-cyan">BARDAUIL</span>
                </h1>
                <h2 style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent)', fontSize: '1.2rem', marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '2px', textShadow: '0 0 10px rgba(0, 255, 136, 0.5)' }}>
                    &gt; FULLSTACK ODOO DEVELOPER
                </h2>
                <p className="hero-subtitle">
                    Building robust ERP solutions and scalable integrations.
                    Specialized in Odoo ecosystem, Python backend, and IoT automation.
                </p>
                <div style={{ display: 'flex', gap: '20px' }}>
                    <a href="#contact" className="cta-button">Get In Touch</a>
                    <a href="#projects" className="cta-button" style={{ borderColor: 'var(--secondary)', color: 'var(--secondary)' }}>View Work</a>
                </div>
            </div>

            <div className="hero-photo-container">
                <div className="hero-photo-wrapper">
                    <div className="photo-border"></div>
                    <img
                        src={Photo}
                        alt="Kaynnan Bardauil"
                        className="hero-photo"
                    />
                    <div className="photo-corners"></div>
                    <div className="photo-scanline"></div>
                    <div className="photo-glitch"></div>
                </div>
            </div>
        </section>
    );
}

export default Hero;
