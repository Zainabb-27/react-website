import React from 'react';

const About = () => {
  return (
    <section style={styles.about} id="about">
      <div style={styles.container}>
        <h2 style={styles.heading}>About <span style={styles.highlight}>Me</span></h2>
        <p style={styles.text}>
          I am a passionate developer currently working on React projects. 
          I love creating modular, clean, and efficient code. My goal is to 
          build digital experiences that make life easier and more beautiful.
        </p>
        <div style={styles.stats}>
          <div style={styles.statBox}>
            <h3>Education</h3>
            <p>Biological Sciences & IT</p>
          </div>
          <div style={styles.statBox}>
            <h3>Focus</h3>
            <p>Web Development</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const styles = {
  about: {
    padding: '100px 20px',
    backgroundColor: '#1f1f1f',
    color: 'white',
    textAlign: 'center',
  },
  container: {
    maxWidth: '900px',
    margin: '0 auto',
  },
  heading: {
    fontSize: '2.5rem',
    marginBottom: '30px',
  },
  highlight: {
    color: '#00d1b2',
  },
  text: {
    fontSize: '1.1rem',
    lineHeight: '1.8',
    color: '#bbb',
    marginBottom: '40px',
  },
  stats: {
    display: 'flex',
    justifyContent: 'center',
    gap: '30px',
    flexWrap: 'wrap',
  },
  statBox: {
    backgroundColor: '#2a2a2a',
    padding: '20px 40px',
    borderRadius: '10px',
    borderBottom: '4px solid #00d1b2',
  },
};

export default About;