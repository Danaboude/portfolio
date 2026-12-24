"use client";
import { useEffect, useRef } from 'react';
import styles from '../styles/Experience.module.css';

const experiences = [
  {
    role: 'Full-Stack Software Engineer (Contract)',
    company: 'Aeriez / P41',
    companyUrl: 'https://aeriez.com/',
    location: 'Belgium (remote)',
    period: 'Dec 2025 – Present',
    bullets: [
      'P41 Time Study: engineers model an assembly line once and get takt time, balance loss, cost per unit and work instructions. Built the line-balancing chart, drag-and-drop Gantt planning, 2D/3D factory layout and PDF/Excel export.',
      'Built an MCP server so an AI assistant can open a Gantt plan, find the waiting time and reorder the work. Every edit is saved as a version the user can undo.',
      'P41 TeamPlanner: planners schedule crews, teams and vans by drag and drop, and the app lists skill gaps and conflicts before the crew leaves.',
      'P41 Time Registration: workers clock in with a personal QR badge, a geofence blocks scans made away from the site, and HR exports the hours to Excel.',
      'With the team, build factory dashboards in Angular and .NET, and a C# service that sends machine alerts to phones over RabbitMQ and MQTT.',
    ],
  },
  {
    role: 'Full-Stack Software Engineer (Contract)',
    company: 'Mostro',
    companyUrl: 'https://mostro.xyz',
    location: 'France (remote)',
    period: 'Jul 2026 – Present',
    bullets: [
      'Built the fan-facing web app in Vue 3 and Nuxt (40+ screens), migrating it from React and Next.js onto a shared UI library.',
      'Integrated Openfort, so signing in with email or Google creates a wallet automatically.',
      'Built the token purchase flow with MoonPay card payments, including signed payment links and webhooks.',
      'Built identity verification (Sumsub KYC) and the investor questionnaire in NestJS and Prisma on PostgreSQL.',
      'Started as an intern (Nov – Dec 2025) and returned on contract.',
    ],
  },
  {
    role: 'Full-Stack Software Engineer (Freelance)',
    company: 'Independent',
    location: 'Antigua and Barbuda',
    period: 'Mar 2024 – Present',
    bullets: [
      'Designed and built Wiket POS, an offline-first Windows point-of-sale system in daily use across five retail stores.',
      'Built the multi-store back office for sales, inventory, expenses and staff pay. Stores keep selling offline and sync through a retry queue.',
      'Built an MCP server with OAuth and read-only scopes, so AI assistants answer questions about sales and stock across all stores.',
      'Deliver features for Rebroker, a B2B real-estate platform for Spain and Latin America, in React Native, Node.js and Prisma.',
    ],
  },
  {
    role: 'Freelance Full-Stack Developer',
    company: 'Independent',
    location: 'Part-time, alongside degree',
    period: 'Feb 2020 – Feb 2024',
    bullets: [
      'Delivered 10+ web and Flutter mobile applications for healthcare, e-commerce and marketplace clients, from Figma designs to release on the App Store and Google Play.',
    ],
  },
];

const Experience = () => {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    cardRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" className={styles.experience}>
      <div className={styles.header}>
        <div className={styles.eyebrow}>Experience</div>
        <h2 className={styles.title}>Where I&apos;ve worked</h2>
      </div>

      <div className={styles.timeline}>
        {experiences.map((exp, i) => (
          <div
            key={i}
            className={styles.card}
            ref={(el) => { cardRefs.current[i] = el; }}
            style={{ transitionDelay: `${i * 80}ms` }}
          >
            <div className={styles.cardTop}>
              <h3 className={styles.role}>{exp.role}</h3>
              <span className={styles.period}>{exp.period}</span>
            </div>
            <p className={styles.company}>{exp.company} · {exp.location}</p>
            <ul className={styles.bullets}>
              {exp.bullets.map((b, j) => (
                <li key={j}>{b}</li>
              ))}
            </ul>
            {exp.companyUrl && (
              <a href={exp.companyUrl} target="_blank" rel="noopener noreferrer" className={styles.companyLink}>
                {exp.companyUrl}
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
