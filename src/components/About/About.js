"use client";
import { motion } from "framer-motion";
import { FaCode, FaBrain, FaDatabase, FaRocket } from "react-icons/fa";
import { personalInfo } from "@/data/constants";
import styles from "./About.module.css";

const highlights = [
  {
    icon: <FaCode size={28} />,
    title: "Full Stack Dev",
    desc: "Building end-to-end web applications with React, Spring Boot & modern tech stacks.",
  },
  {
    icon: <FaBrain size={28} />,
    title: "AI / ML",
    desc: "Creating intelligent systems using TensorFlow, PyTorch & advanced ML algorithms.",
  },
  {
    icon: <FaDatabase size={28} />,
    title: "Data Science",
    desc: "Extracting insights from data using Python, Pandas, and statistical modeling.",
  },
  {
    icon: <FaRocket size={28} />,
    title: "Problem Solver",
    desc: "Passionate about solving complex problems with clean, efficient code.",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function About() {
  return (
    <section id="about" className="section">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        <motion.h2 className="section-title" variants={itemVariants}>
          About Me
        </motion.h2>
        <motion.p className="section-subtitle" variants={itemVariants}>
          A quick snapshot of who I am and what drives me
        </motion.p>

        <motion.div className={styles.aboutContent} variants={itemVariants}>
          <div className={styles.aboutText}>
            <p>
              I&apos;m a <strong>B.Tech CSE</strong> student at{" "}
              <strong>{personalInfo.university}</strong> with a deep passion for
              technology, software development, and artificial intelligence.
            </p>
            <p>
              My journey spans across full-stack web development, machine learning,
              and data science. I thrive on building applications that are not only
              functional but also beautifully designed and user-focused.
            </p>
            <p>
              When I&apos;m not coding, I explore new tech, contribute to open-source,
              and constantly push myself to learn something new every day.
            </p>
          </div>

          <div className={styles.statsGrid}>
            <div className={styles.stat}>
              <span className={styles.statNumber}>3+</span>
              <span className={styles.statLabel}>Projects Built</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>50+</span>
              <span className={styles.statLabel}>Skills Mastered</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>1</span>
              <span className={styles.statLabel}>Internship</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>4</span>
              <span className={styles.statLabel}>Years Learning</span>
            </div>
          </div>
        </motion.div>

        <div className={styles.highlightsGrid}>
          {highlights.map((item, i) => (
            <motion.div
              key={i}
              className={`glass-card ${styles.highlightCard}`}
              variants={itemVariants}
            >
              <div className={styles.highlightIcon}>{item.icon}</div>
              <h3 className={styles.highlightTitle}>{item.title}</h3>
              <p className={styles.highlightDesc}>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
