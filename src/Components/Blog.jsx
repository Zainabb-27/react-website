import React from 'react';

const Blogs = () => {
  const blogPosts = [
    {
      title: "Mastering React Hooks",
      excerpt: "Understanding the power of useEffect and custom hooks in modern web apps.",
      date: "Coming Soon",
      tag: "React"
    },
    {
      title: "CSS Architecture for Scale",
      excerpt: "How to organize your styles using BEM and utility-first frameworks.",
      date: "Coming Soon",
      tag: "Frontend"
    },
    {
      title: "The Future of Web Development",
      excerpt: "Exploring what's next in the world of JavaScript and beyond.",
      date: "Coming Soon",
      tag: "Trends"
    }
  ];

  return (
    <section style={styles.section} id="blogs">
      <h2 style={styles.heading}>Latest <span style={styles.highlight}>Blogs</span></h2>
      <p style={styles.subtext}>Yahan main apne technical insights aur coding tutorials share karunga. Stay tuned!</p>

      <div style={styles.grid}>
        {blogPosts.map((post, index) => (
          <div key={index} style={styles.card}>
            <span style={styles.tag}>{post.tag}</span>
            <h3 style={styles.cardTitle}>{post.title}</h3>
            <p style={styles.cardText}>{post.excerpt}</p>
            <div style={styles.cardFooter}>
              <span style={styles.date}>{post.date}</span>
              <button style={styles.button}>Read More</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const styles = {
  section: { padding: '80px 20px', backgroundColor: '#121212', color: 'white', textAlign: 'center' },
  heading: { fontSize: '2.5rem', marginBottom: '10px' },
  highlight: { color: '#00d1b2' },
  subtext: { color: '#bbb', marginBottom: '40px', fontSize: '1.1rem' },
  grid: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '20px',
    maxWidth: '1200px',
    margin: '0 auto'
  },
  card: {
    backgroundColor: '#1e1e1e',
    padding: '25px',
    borderRadius: '12px',
    width: '300px',
    textAlign: 'left',
    border: '1px solid #333',
    transition: 'transform 0.3s ease',
  },
  tag: {
    backgroundColor: 'rgba(0, 209, 178, 0.1)',
    color: '#00d1b2',
    padding: '4px 10px',
    borderRadius: '20px',
    fontSize: '0.8rem',
    fontWeight: 'bold',
    textTransform: 'uppercase'
  },
  cardTitle: { fontSize: '1.4rem', margin: '15px 0 10px' },
  cardText: { color: '#aaa', fontSize: '0.95rem', lineHeight: '1.5', marginBottom: '20px' },
  cardFooter: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  date: { fontSize: '0.85rem', color: '#666' },
  button: {
    background: 'none',
    border: 'none',
    color: '#00d1b2',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '0.9rem'
  }
};

export default Blogs;