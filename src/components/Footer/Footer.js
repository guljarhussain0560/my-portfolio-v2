"use client";
import { personalInfo } from "@/data/constants";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { FaHeart } from "react-icons/fa";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <span className={styles.logoIcon}>G</span>
            <span className={styles.brandName}>{personalInfo.name}</span>
          </div>

          <div className={styles.socials}>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="GitHub"
            >
              <FaGithub size={20} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="LinkedIn"
            >
              <FaLinkedin size={20} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className={styles.socialLink}
              aria-label="Email"
            >
              <HiOutlineMail size={20} />
            </a>
          </div>
        </div>

        <div className={styles.divider} />

        <p className={styles.copyright}>
          © {new Date().getFullYear()} {personalInfo.name}. Built with{" "}
          <FaHeart className={styles.heart} size={12} /> using Next.js &
          React
        </p>
      </div>
    </footer>
  );
}
