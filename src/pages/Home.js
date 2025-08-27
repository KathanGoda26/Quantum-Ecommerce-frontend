import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Electronic from "../components/Electronic";
import Clothing from "../components/Clothing";
import BestAndNewProductsSection from "../components/BestAndNewProductsSection";
import DealsAndDiscounts from "../components/DealsandDiscounts";
import WhyChooseUsSection from "../components/WhyChooseUs";
import NewsletterSection from "../components/NewsLetter";
import FAQs from "../components/FAQs";

const AnimatedSection = ({ children, delay = 2 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      style={{ marginBottom: "60px" }}
    >
      {children}
    </motion.div>
  );
};

const Home = () => {
  return (
    <div style={{ padding: "30px" }}>
      <section>
        <Electronic />
      </section>

      <section>
        <Clothing />
      </section>

      <section>
        <BestAndNewProductsSection />
      </section>

      <section>
        <DealsAndDiscounts />
      </section>

      <WhyChooseUsSection />

      <AnimatedSection delay={0.12}>
        <FAQs />
      </AnimatedSection>

      <AnimatedSection delay={0.14}>
        <NewsletterSection />
      </AnimatedSection>
    </div>
  );
};

export default Home;