import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { FaPlus, FaMinus } from 'react-icons/fa'

const faqs = [
  {
    question: "What is your return policy?",
    answer: "You can return most items within 30 days of delivery for a full refund or exchange.",
  },
  {
    question: "How long does shipping take?",
    answer: "Standard shipping usually takes 3-5 business days, and express shipping takes 1-2 days.",
  },
  {
    question: "Do you offer international delivery?",
    answer: "Yes, we deliver to over 50 countries worldwide. Shipping charges and time may vary.",
  },
  {
    question: "Can I track my order?",
    answer: "Yes, once your order is shipped, a tracking ID will be shared via email/SMS.",
  },
  {
    question: "How do I cancel or change my order?",
    answer: "Please contact our support team within 24 hours of placing the order to make changes.",
  },
];

const faqVariants = {
  open: { 
    rotate: 0,
    transition: { type: "spring", stiffness: 300, damping: 20 } 
  },
  closed: { 
    rotate: 90,
    transition: { type: "spring", stiffness: 300, damping: 20 } 
  }
};

const answerVariants = {
  open: { 
    opacity: 1,
    height: "auto",
    transition: { 
      type: "spring", 
      stiffness: 300,
      damping: 30,
      duration: 0.3
    } 
  },
  closed: { 
    opacity: 0,
    height: 0,
    transition: { 
      type: "spring", 
      stiffness: 300,
      damping: 30,
      duration: 0.3
    } 
  }
};

const AnimatedFAQItem = ({ faq, index, isSelected, onClick, isOpen, delay }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.5, once: false });

  return (
    <motion.div
      ref={ref}
      key={index}
      data-index={index}
      initial={{ scale: 0.9, opacity: 0, y: 20 }}
      animate={inView ? { 
        scale: 1, 
        opacity: 1, 
        y: 0,
        transition: { duration: 0.3, delay: delay * index }
      } : { scale: 0.9, opacity: 0, y: 20 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      style={styles.card}
      onClick={() => onClick(index)}
    >
      <div style={styles.questionRow}>
        <h3 style={styles.question}>{faq.question}</h3>
        <motion.span
          style={styles.toggleIcon}
          animate={isOpen ? "open" : "closed"}
          variants={faqVariants}
        >
          {isOpen ? <FaMinus/> : <FaPlus/>}
        </motion.span>
      </div>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            style={styles.answerWrapper}
            initial="closed"
            animate="open"
            exit="closed"
            variants={answerVariants}
          >
            <p style={styles.answer}>{faq.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const listRef = useRef(null);
  const [topGradientOpacity, setTopGradientOpacity] = useState(0);
  const [bottomGradientOpacity, setBottomGradientOpacity] = useState(0);

  const toggleFAQ = useCallback((index) => {
    setOpenIndex(openIndex === index ? null : index);
    setSelectedIndex(index);
  }, [openIndex]);

  const handleScroll = (e) => {
    const { scrollTop, scrollHeight, clientHeight } = e.target;
    setTopGradientOpacity(Math.min(scrollTop / 10, 0.5));
    const bottomDistance = scrollHeight - (scrollTop + clientHeight);
    setBottomGradientOpacity(Math.min(bottomDistance / 10, 0.5));
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        const newIndex = selectedIndex < faqs.length - 1 ? selectedIndex + 1 : 0;
        setSelectedIndex(newIndex);
        scrollToItem(newIndex);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        const newIndex = selectedIndex > 0 ? selectedIndex - 1 : faqs.length - 1;
        setSelectedIndex(newIndex);
        scrollToItem(newIndex);
      } else if (e.key === "Enter" && selectedIndex >= 0) {
        e.preventDefault();
        toggleFAQ(selectedIndex);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, toggleFAQ]);

  const scrollToItem = (index) => {
    if (listRef.current) {
      const container = listRef.current;
      const item = container.querySelector(`[data-index="${index}"]`);
      if (item) {
        const containerHeight = container.clientHeight;
        const itemTop = item.offsetTop;
        const itemBottom = itemTop + item.offsetHeight;
        const scrollTop = container.scrollTop;

        if (itemTop < scrollTop) {
          container.scrollTo({ top: itemTop - 20, behavior: "smooth" });
        } else if (itemBottom > scrollTop + containerHeight) {
          container.scrollTo({ top: itemBottom - containerHeight + 20, behavior: "smooth" });
        }
      }
    }
  };

  return (
    <section style={styles.container}>
      <div style={styles.wrapper}>
        <motion.h1 
          style={styles.heading}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Frequently Asked Questions
        </motion.h1>
        
        <div 
          ref={listRef}
          style={{ 
            ...styles.scrollList,
            maxHeight: "600px",
            overflowY: "auto",
            position: "relative"
          }}
          onScroll={handleScroll}
        >
          {faqs.map((faq, index) => (
            <AnimatedFAQItem
              key={index}
              faq={faq}
              index={index}
              isSelected={selectedIndex === index}
              isOpen={openIndex === index}
              onClick={toggleFAQ}
              delay={0.05}
            />
          ))}
          
          <div
            style={{
              ...styles.topGradient,
              opacity: topGradientOpacity,
            }}
          />
          <div
            style={{
              ...styles.bottomGradient,
              opacity: bottomGradientOpacity,
            }}
          />
        </div>
      </div>
    </section>
  );
}

export default FAQSection;

const styles = {
  container: {
    padding: "4rem 1rem",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "inherit",
  },
  wrapper: {
    width: "100%",
    maxWidth: "800px",
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  scrollList: {
    paddingRight: "8px",
  },
  card: {
    color: "inherit",
    borderRadius: "1rem",
    padding: "1.5rem",
    backgroundColor: "var(--footer-bg, rgba(255, 255, 255, 0.95))",
    backdropFilter: "blur(0.1px)",
    WebkitBackdropFilter: "blur(0.1px)",
    boxShadow: "0 6px 10px rgba(0, 0, 0, 0.25)",
    cursor: "pointer",
    marginBottom: "1rem",
    transition: "background-color 0.2s ease, box-shadow 0.2s ease",
  },
  heading: {
    fontFamily: "Bold",
    fontSize: "2rem",
    marginBottom: "1.5rem",
    color: "inherit",
  },
  questionRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  question: {
    fontSize: "1.1rem",
    fontFamily: "Medium",
    color: "inherit",
    margin: 0,
    flex: 1,
  },
  toggleIcon: {
    fontSize: "1rem",
    color: "#673ee6",
    userSelect: "none",
    marginLeft: "1rem",
  },
  answerWrapper: {
    overflow: "hidden",
  },
  answer: {
    marginTop: "1rem",
    color: "inherit",
    opacity: 0.85,
    fontSize: "0.95rem",
    lineHeight: "1.5",
    fontFamily: "Medium",
    paddingTop: "0.5rem",
  },
  topGradient: {
    position: "sticky",
    top: 0,
    left: 0,
    right: 0,
    height: "20px",
    pointerEvents: "none",
    transition: "opacity 0.3s ease",
  },
  bottomGradient: {
    position: "sticky",
    bottom: 0,
    left: 0,
    right: 0,
    height: "20px",
    pointerEvents: "none",
    transition: "opacity 0.3s ease",
  },
};