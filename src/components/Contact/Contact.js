"use client";
import { motion } from "framer-motion";
import { personalInfo } from "@/data/constants";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import {
  HiOutlineMail,
  HiOutlineLocationMarker,
  HiOutlinePhone,
} from "react-icons/hi";
import styles from "./Contact.module.css";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Contact() {
  return (
    <section id="contact" className="section">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        <motion.h2 className="section-title" variants={itemVariants}>
          Get In Touch
        </motion.h2>
        <motion.p className="section-subtitle" variants={itemVariants}>
          Feel free to reach out — I&apos;m always open to new opportunities
        </motion.p>

        <div className={styles.contactGrid}>
          {/* Contact Info */}
          <motion.div className={styles.contactInfo} variants={itemVariants}>
            <h3 className={styles.infoTitle}>Let&apos;s Connect</h3>
            <p className={styles.infoDesc}>
              Whether you have a project in mind, want to collaborate, or just want
              to say hi — my inbox is always open. I&apos;ll get back to you as soon
              as possible!
            </p>

            <div className={styles.contactItems}>
              <div className={styles.contactItem}>
                <div className={styles.contactIcon}>
                  <HiOutlineMail size={22} />
                </div>
                <div>
                  <p className={styles.itemLabel}>Email</p>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className={styles.itemValue}
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>

              <div className={styles.contactItem}>
                <div className={styles.contactIcon}>
                  <HiOutlineLocationMarker size={22} />
                </div>
                <div>
                  <p className={styles.itemLabel}>Location</p>
                  <p className={styles.itemValue}>Assam, India</p>
                </div>
              </div>
            </div>

            <div className={styles.socialLinks}>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialBtn}
                aria-label="GitHub"
              >
                <FaGithub size={20} />
                GitHub
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialBtn}
                aria-label="LinkedIn"
              >
                <FaLinkedin size={20} />
                LinkedIn
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            className={`glass-card ${styles.contactForm}`}
            variants={itemVariants}
            onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target);
              const email = personalInfo.email;
              const subject = formData.get("subject");
              const body = `From: ${formData.get("name")}%0D%0AEmail: ${formData.get("email")}%0D%0A%0D%0A${formData.get("message")}`;
              window.open(`mailto:${email}?subject=${subject}&body=${body}`);
            }}
          >
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Your Name</label>
                <input
                  type="text"
                  name="name"
                  className={styles.formInput}
                  placeholder="John Doe"
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Your Email</label>
                <input
                  type="email"
                  name="email"
                  className={styles.formInput}
                  placeholder="john@example.com"
                  required
                />
              </div>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Subject</label>
              <input
                type="text"
                name="subject"
                className={styles.formInput}
                placeholder="Project Collaboration"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Message</label>
              <textarea
                name="message"
                className={styles.formTextarea}
                rows={5}
                placeholder="Tell me about your project..."
                required
              />
            </div>

            <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
              <HiOutlineMail size={18} />
              Send Message
            </button>
          </motion.form>
        </div>
      </motion.div>
    </section>
  );
}
