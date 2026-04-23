import React from 'react';
import myImage from '../assets/img.jpeg';

const Home = () => {
  return (
    <section style={styles.home} id="home">
      <div style={styles.container}>
        {/* Left Side: Content */}
        <div style={styles.content}>
          <h1 style={styles.title}>
            Hello, I'm a <span style={styles.highlight}>Developer</span>
          </h1>
          <p style={styles.subtitle}>
            Welcome to my professional portfolio. I build clean, modern, and 
            user-friendly web applications with a focus on performance.
          </p>
          <div style={styles.btnGroup}>
            <button style={styles.button}>View My Work</button>
            <button style={styles.secondaryBtn}>Download CV</button>
          </div>
        </div>

        {/* Right Side: Image */}
        <div style={styles.imageContainer}>
          <div style={styles.imageFrame}>
            
<img 
  src={myImage} 
  alt="Profile" 
  style={styles.image} 
/>


          </div>
        </div>
      </div>
    </section>
  );
};

const styles = {
  home: {
    minHeight: '90vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#121212',
    color: 'white',
    padding: '80px 20px',
  },
  container: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    maxWidth: '1100px',
    width: '100%',
    flexWrap: 'wrap-reverse', // Mobile par image upar aa jayegi
    gap: '40px',
  },
  content: {
    flex: '1',
    minWidth: '300px',
    textAlign: 'left',
  },
  title: {
    fontSize: '3.5rem',
    marginBottom: '20px',
    lineHeight: '1.2',
  },
  highlight: {
    color: '#00d1b2',
  },
  subtitle: {
    fontSize: '1.2rem',
    color: '#ccc',
    marginBottom: '30px',
    lineHeight: '1.6',
  },
  btnGroup: {
    display: 'flex',
    gap: '15px',
  },
  button: {
    padding: '12px 30px',
    fontSize: '1rem',
    backgroundColor: '#00d1b2',
    color: 'black',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
  secondaryBtn: {
    padding: '12px 30px',
    fontSize: '1rem',
    backgroundColor: 'transparent',
    color: '#00d1b2',
    border: '2px solid #00d1b2',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
  imageContainer: {
    flex: '1',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: '300px',
  },
  imageFrame: {
    width: '320px',
    height: '320px',
    borderRadius: '50%',
    border: '8px solid #1e1e1e',
    boxShadow: '0 0 20px rgba(0, 209, 178, 0.3)',
    overflow: 'hidden',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1e1e1e',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover', // Isse photo stretch nahi hogi
  },
};

export default Home;