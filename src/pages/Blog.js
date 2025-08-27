import React from "react";

const BlogPage = () => {
  const blogs = [
    {
      title: "How to Choose the Right Product for Your Needs",
      date: "July 10, 2025",
      author: "Kathan Goda",
      excerpt:
        "When it comes to making smart purchase decisions, understanding your priorities and comparing options is key. In this blog, we cover 5 things to look for before buying anything online.",
    },
    {
      title: "Top 10 Deals You Can’t Miss This Month",
      date: "July 2, 2025",
      author: "Editorial Team",
      excerpt:
        "This month is full of incredible offers across all categories! Here’s our curated list of the top 10 deals that give you the most bang for your buck.",
    },
    {
      title: "Customer Stories: How Our Platform Changed the Way They Shop",
      date: "June 20, 2025",
      author: "Aarti Desai",
      excerpt:
        "We interviewed a few of our long-time customers about their journey with us. Their honest stories reflect our mission to make shopping delightful and reliable.",
    },
    {
      title: "5 Tech Gadgets Under ₹1,000 That Are Surprisingly Useful",
      date: "June 5, 2025",
      author: "Tech Insights",
      excerpt:
        "Looking for smart gadgets without breaking the bank? We reviewed 5 must-have tech items under ₹1,000 that can improve your everyday life.",
    },
    {
      title: "Behind the Scenes: How We Pack and Ship Your Orders",
      date: "May 25, 2025",
      author: "Logistics Team",
      excerpt:
        "Ever wondered what happens after you click 'Buy Now'? Take a look into our warehouse operations and how we ensure fast and safe delivery.",
    },
    {
      title: "Eco-Friendly Shopping: What We're Doing for the Planet",
      date: "May 12, 2025",
      author: "Sustainability Desk",
      excerpt:
        "We’re reducing plastic, sourcing responsibly, and working with green logistics providers. Here’s how you’re contributing to a better planet by shopping with us.",
    },
    {
      title: "How to Track Your Orders Like a Pro",
      date: "April 28, 2025",
      author: "Customer Success",
      excerpt:
        "Did you know you can track your orders in real-time? Here’s a quick guide to using our order tracking system efficiently.",
    },
    {
      title: "Upcoming Features You Asked For — and We're Delivering",
      date: "March 30, 2025",
      author: "Product Updates",
      excerpt:
        "Based on your feedback, we’re launching new features in our app and website soon. Here’s a sneak peek into what’s coming!",
    },
  ];

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>From Our Blog</h1>
      <div style={styles.blogList}>
        {blogs.map((blog, index) => (
          <div key={index} style={styles.card}>
            <h2 style={styles.title}>{blog.title}</h2>
            <p style={styles.meta}>
              {blog.date} · by <strong>{blog.author}</strong>
            </p>
            <p style={styles.excerpt}>{blog.excerpt}</p>
            <button style={styles.readMore}>Read More</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogPage;

const styles = {
  container: {
    padding: "40px",
    backgroundColor: "inherit",
    fontFamily: "Regular",
  },
  heading: {
    textAlign: "center",
    fontSize: "2rem",
    fontFamily: "Bold",
    marginBottom: "30px",
  },
  blogList: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "20px",
  },
  card: {
    background: "var(--footer-bg, rgba(255, 255, 255, 0.95))",
    backdropFilter: "blur(0.1px)",
    WebkitBackdropFilter: "blur(10px)",
    padding: "20px",
    borderRadius: "12px",
    width: "320px",
    boxShadow: "0 6px 10px rgba(0, 0, 0, 0.25)",
    border: "1px solid var(--border-color, rgba(0, 0, 0, 0.1))",
  },
  title: {
    fontSize: "1.2rem",
    marginBottom: "10px",
  },
  meta: {
    color: "#673ee6",
    fontSize: "0.9rem",
    marginBottom: "12px",
  },
  excerpt: {
    fontSize: "1rem",
    color: "inherit",
    marginBottom: "16px",
  },
  readMore: {
    padding: "10px 16px",
    background: "#00b090",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontFamily: "Medium",
    color: "#000",
  },
};
