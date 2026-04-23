import React from 'react';

const Projects = () => {
  return (
    <section style={styles.section} id="projects">
      <h2 style={styles.heading}>Featured <span style={styles.highlight}>Projects</span></h2>
      <div style={styles.container}>
        <div style={styles.projectCard}>
          <h3>Portfolio Website</h3>
          <p>A professional React-based portfolio to showcase work and skills.</p>
        </div>
        <div style={styles.projectCard}>
          <h3>E-Commerce UI</h3>
          <p>Modern shopping interface with responsive design.</p>
        </div>
      </div>
    </section>
  );
};

const styles = {
  section: { padding: '80px 20px', backgroundColor: '#1f1f1f', color: 'white', textAlign: 'center' },
  heading: { fontSize: '2.5rem', marginBottom: '40px' },
  highlight: { color: '#00d1b2' },
  container: { display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' },
  projectCard: { backgroundColor: '#2a2a2a', padding: '30px', borderRadius: '15px', width: '300px', textAlign: 'left', borderTop: '5px solid #00d1b2' }
};

export default Projects;