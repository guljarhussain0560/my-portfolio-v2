"use client";
import { motion } from "framer-motion";
import { FaCode, FaBrain, FaDatabase, FaRocket } from "react-icons/fa";
import { projects } from "@/data/projects";
import { personalInfo, experiences, SkillsInfo } from "@/data/constants";
import styles from "./About.module.css";

const stats = [
  ["Projects", projects.length],
  ["Skills", new Set(SkillsInfo.flatMap(group => group.skills.map(skill => skill.name))).size],
  ["Work roles", experiences.length],
  ["Spoken languages", personalInfo.languages.length],
];

const highlights = [
  { icon: <FaCode size={28} />, title: "Backend engineering", desc: "I build APIs that route support tickets and queue long-running audio jobs." },
  { icon: <FaBrain size={28} />, title: "AI evaluation", desc: "I write tests that expose where coding agents miss requirements." },
  { icon: <FaDatabase size={28} />, title: "Machine learning", desc: "I combine time-series models to forecast rainfall in Northeast India." },
  { icon: <FaRocket size={28} />, title: "Cloud deployment", desc: "I package services with Docker and deploy them on Google Cloud and Render." },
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
          {personalInfo.title} · {personalInfo.location}
        </motion.p>

        <motion.div className={styles.aboutContent} variants={itemVariants}>
          <div className={styles.aboutText}>
            <p>
              I graduated from <strong>{personalInfo.university}</strong> with a B.Tech in Computer Science and Engineering.
              My research focused on forecasting rainfall three days ahead across four cities in Northeast India.
            </p>
            <p>
              At Eskillveda, I built tools that separate songs into individual tracks and extract tables from scanned documents.
              Today I evaluate how AI agents use command-line tools to solve software engineering problems.
            </p>
            <p><strong>Languages</strong><br />{personalInfo.languages.join(" · ")}</p>
          </div>

          <div className={styles.statsGrid}>
            {stats.map(([label, value]) => (
              <div className={styles.stat} key={label}>
                <span className={styles.statNumber}>{value}</span>
                <span className={styles.statLabel}>{label}</span>
              </div>
            ))}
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
