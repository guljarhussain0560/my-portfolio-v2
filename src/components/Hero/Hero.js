"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiOutlineMail, HiDownload } from "react-icons/hi";
import { personalInfo } from "@/data/constants";
import styles from "./Hero.module.css";

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = personalInfo.roles[roleIndex];
    const speed = isDeleting ? 40 : 80;

    if (!isDeleting && displayText === currentRole) {
      const timeout = setTimeout(() => setIsDeleting(true), 2000);
      return () => clearTimeout(timeout);
    }

    if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % personalInfo.roles.length);
      return;
    }

    const timeout = setTimeout(() => {
      setDisplayText(
        isDeleting
          ? currentRole.substring(0, displayText.length - 1)
          : currentRole.substring(0, displayText.length + 1)
      );
    }, speed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section id="home" className={styles.hero}>
      <div className={styles.container}>
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.p
            className={styles.greeting}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            className={styles.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            {personalInfo.name}
          </motion.h1>

          <motion.div
            className={styles.roleWrapper}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <span className={styles.roleLabel}>I&apos;m a </span>
            <span className={styles.role}>
              {displayText}
              <span className={styles.cursor}>|</span>
            </span>
          </motion.div>

          <motion.p
            className={styles.description}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            {personalInfo.description}
          </motion.p>

          <motion.div
            className={styles.buttons}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <a href="#contact" className="btn-primary">
              <HiOutlineMail size={18} />
              Contact Me
            </a>
            <a
              href={personalInfo.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <HiDownload size={18} />
              Resume
            </a>
          </motion.div>

          <motion.div
            className={styles.socials}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="GitHub"
            >
              <FaGithub size={22} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="LinkedIn"
            >
              <FaLinkedin size={22} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className={styles.socialLink}
              aria-label="Email"
            >
              <HiOutlineMail size={22} />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className={styles.imageWrapper}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
        >
          <div className={styles.imageGlow} />
          <div className={styles.imageBorder}>
            <Image
              src={personalInfo.profileImage}
              alt={personalInfo.name}
              width={400}
              height={400}
              className={styles.profileImg}
              priority
            />
          </div>
          {/* Floating badges */}
          <motion.div
            className={`${styles.floatingBadge} ${styles.badge1}`}
            animate={{ y: [-10, 10, -10] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            🐍 Python
          </motion.div>
          <motion.div
            className={`${styles.floatingBadge} ${styles.badge2}`}
            animate={{ y: [10, -10, 10] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            ☕ Java
          </motion.div>
          <motion.div
            className={`${styles.floatingBadge} ${styles.badge3}`}
            animate={{ y: [-5, 15, -5] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          >
            ⚛️ React
          </motion.div>
          <motion.div
            className={`${styles.floatingBadge} ${styles.badge4}`}
            animate={{ y: [8, -12, 8] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          >
            ▲ Next.js
          </motion.div>
          <motion.div
            className={`${styles.floatingBadge} ${styles.badge5}`}
            animate={{ y: [-8, 12, -8] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
          >
            🔗 REST APIs
          </motion.div>
          <motion.div
            className={`${styles.floatingBadge} ${styles.badge6}`}
            animate={{ y: [6, -14, 6] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
          >
            🐘 PostgreSQL
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className={styles.scrollIndicator}
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className={styles.scrollMouse}>
          <div className={styles.scrollWheel} />
        </div>
      </motion.div>
    </section>
  );
}
