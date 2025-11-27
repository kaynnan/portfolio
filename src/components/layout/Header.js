import React from 'react';

function Header() {
    return (
        <header className="header">
            <div className="logo">K.BARDAUIL</div>
            <nav className="nav-links">
                <a href="#about" className="nav-link">ABOUT</a>
                <a href="#experience" className="nav-link">EXPERIENCE</a>
                <a href="#skills" className="nav-link">SKILLS</a>
                <a href="#projects" className="nav-link">PROJECTS</a>
                <a href="#contact" className="nav-link">CONTACT</a>
            </nav>
        </header>
    );
}

export default Header;
