"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { education } from "@/data/constants";
import { FaGraduationCap } from "react-icons/fa";
import styles from "./Education.module.css";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Education() {
  return (
    <section id="education" className="section">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        <motion.h2 className="section-title" variants={itemVariants}>
          Education
        </motion.h2>
        <motion.p className="section-subtitle" variants={itemVariants}>
          My academic journey and qualifications
        </motion.p>

        <div className={styles.educationGrid}>
          {education.map((edu) => (
            <motion.div
              key={edu.id}
              className={`glass-card ${styles.eduCard}`}
              variants={itemVariants}
              whileHover={{ y: -6, scale: 1.02 }}
            >
              <div className={styles.eduHeader}>
                <div className={styles.eduLogo}>
                  <Image
                    src={edu.img}
                    alt={edu.school}
                    width={52}
                    height={52}
                    className={styles.logoImg}
                  />
                </div>
                <div className={styles.eduInfo}>
                  <h3 className={styles.eduSchool}>{edu.school}</h3>
                  <p className={styles.eduDegree}>{edu.degree}</p>
                </div>
              </div>

              <div className={styles.eduMeta}>
                <span className={styles.eduDate}>📅 {edu.date}</span>
                {edu.grade && <span className={styles.eduGrade}>
                  <FaGraduationCap size={14} />
                  {edu.grade}
                </span>}
              </div>

              <p className={styles.eduDesc}>{edu.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
