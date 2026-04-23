import React from 'react';

const Contact = () => {
  return (
    <section style={styles.section} id="contact">
      <h2 style={styles.heading}>Get In <span style={styles.highlight}>Touch</span></h2>
      <p style={styles.subtext}>Koi project hai ya sirf "Hi" kehna chahte hain? Mera inbox hamesha open hai!</p>

      <div style={styles.container}>
        {/* Left Side: Contact Info */}
        <div style={styles.infoSide}>
          <div style={styles.infoCard}>
            <h3 style={styles.infoTitle}>Contact Information</h3>
            <p style={styles.infoText}>📧 <strong>Email:</strong> yourname@example.com</p>
            <p style={styles.infoText}>📍 <strong>Location:</strong> Karachi, Pakistan</p>
            <p style={styles.infoText}>💼 <strong>Freelance:</strong> Available</p>
            
            <div style={styles.socials}>
              <a href="#" style={styles.socialLink}>LinkedIn</a>
              <a href="#" style={styles.socialLink}>GitHub</a>
              <a href="#" style={styles.socialLink}>Twitter</a>
            </div>
          </div>
        </div>

        {/* Right Side: Contact Form */}
        <form style={styles.form} onSubmit={(e) => e.preventDefault()}>
          <input type="text" placeholder="Your Name" style={styles.input} />
          <input type="email" placeholder="Your Email" style={styles.input} />
          <textarea placeholder="Your Message" rows="5" style={styles.textarea}></textarea>
          <button type="submit" style={styles.button}>Send Message</button>
        </form>
      </div>
    </section>
  );
};

const styles = {
  section: { padding: '80px 20px', backgroundColor: '#121212', color: 'white', textAlign: 'center' },
  heading: { fontSize: '2.5rem', marginBottom: '10px' },
  highlight: { color: '#00d1b2' },
  subtext: { color: '#bbb', marginBottom: '50px' },
  container: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '40px',
    maxWidth: '1000px',
    margin: '0 auto'
  },
  infoSide: { flex: '1', minWidth: '300px', textAlign: 'left' },
  infoCard: {
    backgroundColor: '#1e1e1e',
    padding: '30px',
    borderRadius: '15px',
    borderLeft: '5px solid #00d1b2'
  },
  infoTitle: { marginBottom: '20px', fontSize: '1.5rem' },
  infoText: { marginBottom: '15px', color: '#ccc', fontSize: '1.1rem' },
  socials: { marginTop: '25px', display: 'flex', gap: '15px' },
  socialLink: { color: '#00d1b2', textDecoration: 'none', fontWeight: 'bold', fontSize: '0.9rem' },
  form: {
    flex: '1',
    minWidth: '300px',
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  },
  input: {
    padding: '15px',
    borderRadius: '8px',
    border: '1px solid #333',
    backgroundColor: '#1e1e1e',
    color: 'white',
    outline: 'none',
    fontSize: '1rem'
  },
  textarea: {
    padding: '15px',
    borderRadius: '8px',
    border: '1px solid #333',
    backgroundColor: '#1e1e1e',
    color: 'white',
    outline: 'none',
    fontSize: '1rem',
    resize: 'none'
  },
  button: {
    padding: '15px',
    backgroundColor: '#00d1b2',
    color: '#121212',
    border: 'none',
    borderRadius: '8px',
    fontWeight: 'bold',
    fontSize: '1rem',
    cursor: 'pointer',
    transition: '0.3s'
  }
};

export default Contact;