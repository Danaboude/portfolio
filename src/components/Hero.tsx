"use client";
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import styles from '../styles/Hero.module.css';

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const children = el.querySelectorAll('[data-animate]');
    gsap.fromTo(
      children,
      { y: 32, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        delay: 0.1,
      }
    );
  }, []);

  return (
    <section className={styles.hero} ref={containerRef}>
      <div className={styles.eyebrow} data-animate>
        Full-Stack Engineer · AI &amp; MCP
      </div>

      <h1 className={styles.heading} data-animate>
        Software that<br />
        <em>businesses</em> run<br />
        on every day.
      </h1>

      <p className={styles.subheading} data-animate>
        I build web, desktop and mobile products in TypeScript, from factory planning tools
        to a point-of-sale system used daily in five stores. I also build MCP servers that
        let AI assistants work with live business data.
      </p>

      <div className={styles.actions} data-animate>
        <a href="#projects" className={styles.primaryBtn}>
          View Projects
          <span className={styles.iconCircle}>↗</span>
        </a>
        <a
          href="https://linkedin.com/in/abdulkareem-dandal-a10470234"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.secondaryBtn}
        >
          LinkedIn
        </a>
        <a
          href="https://github.com/danaboude"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.secondaryBtn}
        >
          GitHub
        </a>
      </div>

      <div className={styles.stats} data-animate>
        <div className={styles.stat}>
          <span className={styles.statNum}>10+</span>
          <span className={styles.statLabel}>Apps Shipped</span>
        </div>
        <div className={styles.divider} />
        <div className={styles.stat}>
          <span className={styles.statNum}>5</span>
          <span className={styles.statLabel}>Stores on Wiket POS</span>
        </div>
        <div className={styles.divider} />
        <div className={styles.stat}>
          <span className={styles.statNum}>2</span>
          <span className={styles.statLabel}>MCP Servers Built</span>
        </div>
        <div className={styles.divider} />
        <div className={styles.stat}>
          <span className={styles.statNum}>2020</span>
          <span className={styles.statLabel}>Building Since</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
