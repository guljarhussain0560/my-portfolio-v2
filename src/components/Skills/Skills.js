"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaAws } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";
import * as SiIcons from "react-icons/si";
import { SkillsInfo } from "@/data/constants";
import styles from "./Skills.module.css";

function SkillIcon({ iconName, color }) {
  const IconComponent = { FaAws, VscVscode }[iconName] || SiIcons[iconName];
  if (!IconComponent) return <span style={{ fontSize: 28, color }}>⬡</span>;
  return <IconComponent size={28} color={color} />;
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="skills" className="section">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        <motion.h2 className="section-title" variants={itemVariants}>
          Skills & Technologies
        </motion.h2>
        <motion.p className="section-subtitle" variants={itemVariants}>
          Tools and techniques I use in software development and AI
        </motion.p>

        {/* Tab Buttons */}
        <motion.div className={styles.tabs} variants={itemVariants}>
          {SkillsInfo.map((cat, i) => (
            <button
              key={cat.title}
              className={`${styles.tab} ${activeTab === i ? styles.activeTab : ""}`}
              aria-pressed={activeTab === i}
              onClick={() => setActiveTab(i)}
            >
              {cat.title}
            </button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            className={styles.skillsGrid}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {SkillsInfo[activeTab].skills.map((skill, i) => (
              <motion.div
                key={skill.name}
                className={`glass-card ${styles.skillCard}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05, duration: 0.3 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className={styles.skillIcon}>
                  <SkillIcon iconName={skill.icon} color={skill.color} />
                </div>
                <span className={styles.skillName}>{skill.name}</span>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
