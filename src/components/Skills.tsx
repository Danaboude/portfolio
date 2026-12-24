"use client";
import { useEffect, useRef } from 'react';
import styles from '../styles/Skills.module.css';

const skillsData = [
  {
    name: 'Languages',
    pills: ['TypeScript', 'JavaScript', 'SQL', 'Python', 'C#', 'Dart'],
  },
  {
    name: 'Front End',
    pills: ['Angular', 'Vue 3', 'Nuxt', 'React', 'Next.js', 'RxJS', 'Tailwind CSS', 'PrimeVue'],
  },
  {
    name: 'Back End',
    pills: ['Node.js', 'Express', 'NestJS', '.NET', 'REST APIs', 'Serverless functions', 'Socket.io', 'RabbitMQ', 'MQTT'],
  },
  {
    name: 'AI & Integrations',
    pills: ['Model Context Protocol (MCP)', 'OAuth 2.0', 'JWT', 'Microsoft sign-in (MSAL)', 'Openfort', 'MoonPay', 'Sumsub'],
  },
  {
    name: 'Databases',
    pills: ['PostgreSQL', 'SQL Server', 'SQLite', 'MongoDB', 'Prisma', 'Drizzle'],
  },
  {
    name: 'Desktop & Mobile',
    pills: ['Electron', 'React Native (Expo)', 'Flutter', 'BLoC', 'Firebase', 'Offline storage'],
  },
  {
    name: 'Cloud & DevOps',
    pills: ['Azure', 'Azure DevOps', 'Vercel', 'Netlify', 'Docker', 'GitHub Actions', 'GitLab CI', 'Nginx'],
  },
  {
    name: 'Testing',
    pills: ['Vitest', 'Jest', 'Playwright'],
  },
];

const Skills = () => {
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
    <section id="skills" className={styles.skills}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <div className={styles.eyebrow}>Skills</div>
          <h2 className={styles.title}>Tech stack</h2>
        </div>

        <div className={styles.grid}>
          {skillsData.map((cat, i) => (
            <div
              key={cat.name}
              className={styles.category}
              ref={(el) => { cardRefs.current[i] = el; }}
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <p className={styles.categoryName}>{cat.name}</p>
              <div className={styles.pills}>
                {cat.pills.map((pill) => (
                  <span key={pill} className={styles.pill}>{pill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
