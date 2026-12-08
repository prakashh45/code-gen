import React from 'react';
import { motion } from 'framer-motion';
import { FiTarget, FiEye, FiHeart } from 'react-icons/fi';
import { Page, PageHeader, SectionHeading } from '../components/Shared';
import { company } from '../data/siteData';

// Uses src/assets/founder.jpg when present, otherwise falls back to initials.
const founderContext = require.context('../assets', false, /^\.\/founder\.(jpe?g|png|webp)$/);
const founderPhoto = founderContext.keys().length
  ? founderContext(founderContext.keys()[0])
  : null;

const pillars = [
  {
    icon: FiTarget,
    title: 'Mission',
    text: 'To deliver innovative software solutions while nurturing future tech talent.',
  },
  {
    icon: FiEye,
    title: 'Vision',
    text: "To become Maharashtra's leading tech hub for development and training.",
  },
  {
    icon: FiHeart,
    title: 'Values',
    text: 'Innovation, Quality, Mentorship, Integrity.',
  },
];

const timeline = [
  { year: '2022', title: 'Founded', text: 'CodeGen Technologies opens in Satara as a software development firm.' },
  { year: '2023', title: 'First batch of interns', text: 'Our first internship cohort joins the head office and works on live projects.' },
  { year: '2024', title: 'Expanded service offerings', text: 'Cloud, cyber security, machine learning and design join our development practice.' },
  { year: '2026', title: '500+ students trained', text: 'More than five hundred students have now trained with our team.' },
];

function StoryVisual() {
  return (
    <div className="story-visual" aria-hidden="true">
      <svg viewBox="0 0 400 400" className="story-visual__svg">
        <defs>
          <linearGradient id="sv-blue" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0050b3" />
            <stop offset="100%" stopColor="#002b71" />
          </linearGradient>
        </defs>
        <rect x="40" y="40" width="320" height="320" rx="32" fill="#eef2ff" />
        <circle cx="300" cy="100" r="56" fill="url(#sv-blue)" opacity="0.92" />
        <rect x="72" y="220" width="140" height="100" rx="16" fill="url(#sv-blue)" />
        <path d="M232 320 L312 200 L352 320 Z" fill="#e63946" opacity="0.9" />
        <g fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="800">
          <text x="80" y="140" fontSize="64" fill="#002b71">&lt;/&gt;</text>
          <text x="104" y="282" fontSize="28" fill="#ffffff">{'{ }'}</text>
        </g>
        <g stroke="#0050b3" strokeWidth="3" strokeLinecap="round" opacity="0.35">
          <line x1="80" y1="176" x2="220" y2="176" />
          <line x1="80" y1="196" x2="180" y2="196" />
        </g>
      </svg>
      <div className="story-visual__dots" />
      <div className="story-visual__tag">
        <strong>Since {company.founded}</strong>
        <span>Satara, Maharashtra</span>
      </div>
    </div>
  );
}

function About() {
  return (
    <Page>
      <PageHeader
        title="About CodeGen Technologies"
        crumb="About"
        subtitle="A development studio and training centre working to close the gap between what colleges teach and what the industry needs."
      />

      <section className="section">
        <div className="container split">
          <div className="split__text" data-aos="fade-right">
            <span className="eyebrow">Our Story</span>
            <h2>Started as a dev shop. Grew into a launchpad.</h2>
            <p>
              CodeGen Technologies was founded in Satara in {company.founded} as a software
              development firm, building websites, business applications and mobile apps for local
              and regional clients.
            </p>
            <p>
              Working with fresh graduates, we kept seeing the same pattern: strong fundamentals on
              paper, but little exposure to how real software is planned, built, reviewed and
              shipped. So we opened our doors to learners.
            </p>
            <p>
              Today our internships and training programs run alongside our client work. Students
              learn from the developers delivering projects, using the same tools and standards. Our
              goal is simple: bridge the gap between education and industry, right here in Satara.
            </p>
          </div>
          <div className="split__visual" data-aos="fade-left">
            <StoryVisual />
          </div>
        </div>
      </section>

      <section className="section section--muted">
        <div className="container">
          <SectionHeading
            label="What Drives Us"
            title="Mission, vision and values"
            subtitle="The principles behind every project we deliver and every student we mentor."
          />
          <div className="card-grid card-grid--3">
            {pillars.map(({ icon: Icon, title, text }, i) => (
              <motion.article
                className="card pillar-card"
                key={title}
                data-aos="zoom-in"
                data-aos-delay={(i + 1) * 100}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
              >
                <div className="icon-box">
                  <Icon />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading label="Leadership" title="The team behind CodeGen" />
          <div className="founder" data-aos="fade-up">
            {founderPhoto ? (
              <img
                src={founderPhoto}
                alt={`${company.founder}, Founder and CEO of CodeGen Technologies`}
                className="founder__avatar founder__avatar--photo"
                width="160"
                height="160"
                loading="lazy"
              />
            ) : (
              <div className="founder__avatar" aria-hidden="true">
                SM
              </div>
            )}
            <div className="founder__body">
              <h3>{company.founder}</h3>
              <span className="founder__role">Founder &amp; CEO</span>
              <p>
                Shubham leads the company's vision across both client delivery and training. He
                started CodeGen with a belief that talented students in Satara deserve the same
                industry exposure as those in larger cities, and that the best way to learn software
                is to build it with people who do it every day. He oversees project delivery,
                curriculum and the internship program.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--muted">
        <div className="container">
          <SectionHeading label="Our Journey" title="Milestones so far" />
          <ol className="timeline">
            {timeline.map((item, i) => (
              <li
                className="timeline__item"
                key={`${item.year}-${item.title}`}
                data-aos={i % 2 === 0 ? 'fade-right' : 'fade-left'}
              >
                <span className="timeline__year">{item.year}</span>
                <div className="timeline__card">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </Page>
  );
}

export default About;
