"use client";
import { motion } from "framer-motion";
import { FiTerminal } from "react-icons/fi";
import Image from "next/image";
import { experiences } from "@/data/constants";
import styles from "./Experience.module.css";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Experience() {
  return (
    <section id="experience" className="section">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        <motion.h2 className="section-title" variants={itemVariants}>
          Experience
        </motion.h2>
        <motion.p className="section-subtitle" variants={itemVariants}>
          My professional journey and work experience
        </motion.p>

        <div className={styles.timeline}>
          {experiences.map((exp) => (
            <motion.div
              key={exp.id}
              className={styles.timelineItem}
              variants={itemVariants}
            >
              <div className={styles.timelineLine}>
                <div className={styles.timelineDot} />
              </div>

              <div className={`glass-card ${styles.expCard}`}>
                <div className={styles.expHeader}>
                  <div className={styles.companyLogo}>
                    {exp.img ? <Image
                      src={exp.img}
                      alt={exp.company}
                      width={56}
                      height={56}
                      className={styles.logoImg}
                    /> : <FiTerminal size={28} color="var(--accent)" />}
                  </div>
                  <div className={styles.expInfo}>
                    <h3 className={styles.expRole}>{exp.role}</h3>
                    <p className={styles.expCompany}>{exp.company}</p>
                    <p className={styles.expDate}>{[exp.date, exp.location].filter(Boolean).join(" · ")}</p>
                  </div>
                </div>

                <p className={styles.expDesc}>{exp.desc}</p>

                <div className={styles.expSkills}>
                  {exp.skills.map((skill) => (
                    <span key={skill} className={styles.skillTag}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
