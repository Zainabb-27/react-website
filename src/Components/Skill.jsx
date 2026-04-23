import React from 'react';

const Skills = () => {
  const skillList = ["React.js", "JavaScript", "HTML5", "CSS3", "Node.js", "GitHub"];
  return (
    <section style={styles.section} id="skills">
      <h2 style={styles.heading}>My <span style={styles.highlight}>Skills</span></h2>
      <div style={styles.grid}>
        {skillList.map((skill) => (
          <div key={skill} style={styles.card}>{skill}</div>
        ))}
      </div>
    </section>
  );
};

const styles = {
  section: { padding: '80px 20px', backgroundColor: '#121212', textAlign: 'center', color: 'white' },
  heading: { fontSize: '2.5rem', marginBottom: '40px' },
  highlight: { color: '#00d1b2' },
  grid: { display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' },
  card: { padding: '15px 30px', backgroundColor: '#1f1f1f', borderRadius: '8px', border: '1px solid #00d1b2', fontWeight: 'bold' }
};

export default Skills;