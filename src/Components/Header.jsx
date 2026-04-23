import React from 'react';

const Header = () => {
  return (
    <header style={styles.header}>
      <div style={styles.logo}>MyPortfolio</div>
      <nav>
        <ul style={styles.navLinks}>
          <li><a href="#home" style={styles.link}>Home</a></li>
          <li><a href="#about" style={styles.link}>About</a></li>
          <li><a href="#skills" style={styles.link}>Skills</a></li>
          <li><a href="#projects" style={styles.link}>Projects</a></li>
          <li><a href="#blogs" style={styles.link}>Blogs</a></li>
          <li><a href="#feedback" style={styles.link}>Feedback</a></li>
          <li><a href="#contact" style={styles.link}>Contact</a></li>
        </ul>
      </nav>
    </header>
  );
};

const styles = {
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px 50px',
    backgroundColor: '#121212',
    color: 'white',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    borderBottom: '1px solid #333'
  },
  logo: { fontSize: '24px', fontWeight: 'bold', color: '#00d1b2' },
  navLinks: { display: 'flex', listStyle: 'none', gap: '20px' },
  link: { textDecoration: 'none', color: 'white', fontSize: '15px', fontWeight: '500' }
};

export default Header;