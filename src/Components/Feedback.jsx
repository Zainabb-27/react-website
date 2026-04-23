import React from 'react';

const Feedback = () => {
  const testimonials = [
    {
      name: "Suresh Sharma",
      role: "Founder, TechFlow",
      text: "Is bande ka kaam kamaal ka hai! Attention to detail aur delivery time dono perfect hain. Highly recommended!",
      rating: "⭐⭐⭐⭐⭐"
    },
    {
      name: "Sarah Jenkins",
      role: "Project Manager",
      text: "Working with them was a breeze. They understood the requirements perfectly and delivered a high-quality product.",
      rating: "⭐⭐⭐⭐⭐"
    },
    {
      name: "Zeeshan Khan",
      role: "Startup Owner",
      text: "Mujhe ek modern website chahiye thi aur inhone bilkul waisa hi banake diya. Creative ideas aur technical skills top-notch hain.",
      rating: "⭐⭐⭐⭐"
    }
  ];

  return (
    <section style={styles.section} id="feedback">
      <h2 style={styles.heading}>Client <span style={styles.highlight}>Feedback</span></h2>
      <p style={styles.subtext}>Mere pichle clients ka mere kaam ke baare mein kya kehna hai:</p>
      
      <div style={styles.grid}>
        {testimonials.map((item, index) => (
          <div key={index} style={styles.card}>
            <div style={styles.rating}>{item.rating}</div>
            <p style={styles.quote}>"{item.text}"</p>
            <div style={styles.clientInfo}>
              <div style={styles.avatar}>{item.name.charAt(0)}</div>
              <div style={{textAlign: 'left'}}>
                <h4 style={styles.clientName}>{item.name}</h4>
                <span style={styles.clientRole}>{item.role}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const styles = {
  section: { padding: '80px 20px', backgroundColor: '#1f1f1f', color: 'white', textAlign: 'center' },
  heading: { fontSize: '2.5rem', marginBottom: '10px' },
  highlight: { color: '#00d1b2' },
  subtext: { color: '#aaa', marginBottom: '40px' },
  grid: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '25px',
    maxWidth: '1200px',
    margin: '0 auto'
  },
  card: {
    backgroundColor: '#252525',
    padding: '30px',
    borderRadius: '15px',
    width: '320px',
    borderBottom: '4px solid #00d1b2',
    boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
    transition: 'transform 0.3s'
  },
  rating: { marginBottom: '15px', fontSize: '0.9rem' },
  quote: { fontStyle: 'italic', color: '#eee', fontSize: '1.05rem', lineHeight: '1.6', marginBottom: '25px', minHeight: '80px' },
  clientInfo: { display: 'flex', alignItems: 'center', gap: '15px' },
  avatar: { 
    width: '45px', 
    height: '45px', 
    borderRadius: '50%', 
    backgroundColor: '#00d1b2', 
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    fontWeight: 'bold',
    fontSize: '1.2rem'
  },
  clientName: { margin: 0, fontSize: '1.1rem' },
  clientRole: { fontSize: '0.85rem', color: '#00d1b2' }
};

export default Feedback;