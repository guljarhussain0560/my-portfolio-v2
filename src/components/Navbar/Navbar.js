"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenu, HiX } from "react-icons/hi";
import { navLinks, personalInfo } from "@/data/constants";
import { useTheme, themes } from "@/context/ThemeContext";
import { IoColorPaletteOutline } from "react-icons/io5";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showThemes, setShowThemes] = useState(false);
  const { currentTheme, setCurrentTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className={styles.container}>
        {/* Logo */}
        <a href="#home" className={styles.logo}>
          <span className={styles.logoIcon}>G</span>
          <span className={styles.logoText}>
            {personalInfo.name.split(" ")[0]}
          </span>
        </a>

        {/* Desktop Nav */}
        <div className={styles.desktopNav}>
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className={styles.navLink}>
              {link.name}
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className={styles.actions}>
          {/* Theme Switcher */}
          <div className={styles.themeWrapper}>
            <button
              className={styles.themeBtn}
              onClick={() => setShowThemes(!showThemes)}
              aria-label="Change theme"
            >
              <IoColorPaletteOutline size={22} />
            </button>

            <AnimatePresence>
              {showThemes && (
                <motion.div
                  className={styles.themeDropdown}
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className={styles.themeGrid}>
                    {Object.entries(themes).map(([key, theme]) => (
                      <button
                        key={key}
                        className={`${styles.themeOption} ${
                          currentTheme === key ? styles.activeTheme : ""
                        }`}
                        onClick={() => {
                          setCurrentTheme(key);
                          setShowThemes(false);
                        }}
                        title={theme.name}
                      >
                        <span className={styles.themeEmoji}>
                          {theme.emoji}
                        </span>
                        <span className={styles.themeName}>{theme.name}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Mobile Toggle */}
          <button
            className={styles.mobileToggle}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <HiX size={24} /> : <HiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className={styles.mobileMenu}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.name}
                href={link.href}
                className={styles.mobileLink}
                onClick={() => setIsOpen(false)}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: i * 0.05 }}
              >
                {link.name}
              </motion.a>
            ))}

            {/* Mobile Theme Selector */}
            <div className={styles.mobileThemes}>
              <p className={styles.mobileThemeLabel}>Themes</p>
              <div className={styles.mobileThemeGrid}>
                {Object.entries(themes).map(([key, theme]) => (
                  <button
                    key={key}
                    className={`${styles.mobileThemeBtn} ${
                      currentTheme === key ? styles.activeTheme : ""
                    }`}
                    onClick={() => {
                      setCurrentTheme(key);
                      setIsOpen(false);
                    }}
                  >
                    {theme.emoji}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
