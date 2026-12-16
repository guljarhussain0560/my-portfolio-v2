"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { FiArrowRight, FiArrowUpRight, FiGithub, FiSearch, FiX } from "react-icons/fi";
import { projects } from "@/data/projects";
import styles from "./Projects.module.css";

const filters = ["All", ...(projects.some(p => p.featured) ? ["Featured"] : []),
  ...new Set(projects.flatMap(p => p.categories))];

function Artwork({ project }) {
  return (
    <Image
      src={project.image || "/assets/projects/" + project.id + ".webp"}
      width={1600} height={900} alt=""
      sizes="(max-width: 720px) 100vw, (max-width: 1200px) 55vw, 680px"
      className={styles.image}
    />
  );
}

function Links({ project }) {
  return Object.entries(project.links || {}).map(([label, url]) => url && (
    <a key={label} href={url} target="_blank" rel="noopener noreferrer"
      aria-label={project.title + " " + label}>
      {url.startsWith("https://github.com/") ? <FiGithub /> : <FiArrowUpRight />}
      {label}
    </a>
  ));
}

function Details({ project, dismiss }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog ref={ref} className={styles.dialog} aria-labelledby="project-name"
      onCancel={dismiss} onClick={event => {
        if (event.target === event.currentTarget) dismiss();
      }}>
      <div>
        <button className={styles.close} aria-label="Close details" onClick={dismiss}><FiX /></button>
        <Artwork project={project} />
        <div className={styles.content}>
          <small>{project.categories.join(" · ")}</small>
          <h3 id="project-name">{project.title}</h3>
          <p>{project.description} {project.details}</p>
          <div className={styles.tags}>{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
          <div className={styles.actions}><Links project={project} /></div>
        </div>
      </div>
    </dialog>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const reduced = useReducedMotion();
  const results = projects.filter(p => {
    const matches = filter === "All" || (filter === "Featured" ? p.featured : p.categories.includes(filter));
    return matches && [p.title, p.description, p.details, ...p.categories, ...p.tags]
      .join(" ").toLowerCase().includes(query.trim().toLowerCase());
  });

  return (
    <section id="projects" className={"section " + styles.gallery}>
      <h2 className="section-title">Projects</h2>
      <p className="section-subtitle">Applications, experiments and research</p>
      <div className={styles.toolbar}>
        <div className={styles.filters} role="group" aria-label="Filter projects">
          {filters.map(name => (
            <button key={name} aria-pressed={filter === name} onClick={() => setFilter(name)}>
              {name}
            </button>
          ))}
        </div>
        <label className={styles.search}>
          <FiSearch />
          <input type="search" placeholder="Search projects" aria-label="Search projects"
            value={query} onChange={e => setQuery(e.target.value)} />
          <span role="status" aria-label="Matching projects">{results.length}/{projects.length}</span>
        </label>
      </div>
      <div className={styles.grid}>
        <AnimatePresence mode="popLayout">
          {results.map((p, index) => (
            <motion.article key={p.id} layout={reduced ? false : "position"}
              initial={reduced ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              exit={{ opacity: 0, transition: { duration: reduced ? 0 : 0.12 } }}
              transition={{ duration: reduced ? 0 : 0.38, delay: (index % 2) * 0.07,
                layout: { type: "spring", stiffness: 320, damping: 32 } }}
              className={p.wide || results.length === 1 ? styles.wide : undefined}>
              <div className={styles.card}>
                <button className={styles.cover} onClick={() => setSelected(p)}
                  aria-label={"View " + p.title + " details"}>
                  <Artwork project={p} />
                </button>
                <div className={styles.content}>
                  <small>{p.featured && "Featured · "}{p.categories[0]}</small>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <div className={styles.tags}>{p.tags.slice(0, 4).map(tag => <span key={tag}>{tag}</span>)}</div>
                  <div className={styles.actions}>
                    <Links project={p} />
                    <button onClick={() => setSelected(p)} aria-label={"Details for " + p.title}>
                      Details <FiArrowRight />
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
      {!results.length && <div className={styles.empty}>No matching projects.
        <button onClick={() => { setFilter("All"); setQuery(""); }}>Clear filters</button>
      </div>}
      {selected && <Details project={selected} dismiss={() => setSelected(null)} />}
    </section>
  );
}
