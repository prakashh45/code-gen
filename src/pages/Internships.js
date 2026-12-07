import React from 'react';
import { motion } from 'framer-motion';
import {
  FiArrowRight,
  FiCheck,
  FiClock,
  FiMapPin,
  FiFileText,
  FiAward,
  FiBriefcase,
  FiFolder,
  FiUserCheck,
  FiThumbsUp,
  FiSend,
  FiMessageSquare,
  FiMail,
  FiBookOpen,
  FiCode,
  FiStar,
} from 'react-icons/fi';
import { Page, PageHeader, SectionHeading, Button } from '../components/Shared';
import { services } from '../data/siteData';

const benefits = [
  { icon: FiFileText, title: 'Offer Letter on Joining', text: 'A formal offer letter on day one of your internship.' },
  { icon: FiAward, title: 'Completion Certificate', text: 'A verifiable certificate once you complete the program.' },
  { icon: FiBriefcase, title: 'Real Project Experience', text: 'Contribute to live projects, not only classroom exercises.' },
  { icon: FiFolder, title: 'Portfolio Building', text: 'Leave with deployed work you can show recruiters.' },
  { icon: FiUserCheck, title: 'Placement Assistance', text: 'Resume reviews, mock interviews and referrals.' },
  { icon: FiThumbsUp, title: 'Letter of Recommendation', text: 'For interns who show outstanding work and commitment.' },
];

const steps = [
  { icon: FiSend, title: 'Apply Online' },
  { icon: FiMessageSquare, title: 'Interview' },
  { icon: FiMail, title: 'Get Offer Letter' },
  { icon: FiBookOpen, title: 'Start Learning' },
  { icon: FiCode, title: 'Build Projects' },
  { icon: FiStar, title: 'Get Certified' },
];

// Placeholder testimonials: replace with real, consented intern feedback before launch.
const testimonials = [
  {
    initials: 'AP',
    name: 'Intern, Java Full Stack',
    meta: '2025 Batch',
    quote:
      'Working on an actual client module taught me more about Spring Boot in a few weeks than a semester of theory. The code reviews were tough and genuinely useful.',
  },
  {
    initials: 'SK',
    name: 'Intern, Flutter Development',
    meta: '2025 Batch',
    quote:
      'I joined knowing basic Dart. I left with two apps in my portfolio and the confidence to explain every decision I made in them during interviews.',
  },
  {
    initials: 'RJ',
    name: 'Intern, Data Science',
    meta: '2026 Batch',
    quote:
      'The mentors expected us to work like a team member, with deadlines and standups. That shift in mindset is what helped me most.',
  },
];

function Internships() {
  return (
    <Page>
      <PageHeader
        title="Internship Programs"
        crumb="Internships"
        subtitle="Offline, mentor-led programs at our Satara head office for students and fresh graduates."
      />

      <section className="section">
        <div className="container split">
          <div className="split__text" data-aos="fade-right">
            <span className="eyebrow">Launch Your Career in Tech</span>
            <h2>Learn by building, not by watching</h2>
            <p>
              Our internships put you inside a working software company. You will write code that
              gets reviewed, attend team standups, meet deadlines and contribute to projects that are
              actually used.
            </p>
            <p>
              Every program is led by industry practitioners who mentor small batches in person, so
              you get feedback on your work every day instead of at the end of the course.
            </p>
          </div>
          <div className="intro-facts" data-aos="fade-left">
            <div className="intro-fact">
              <FiClock />
              <div>
                <strong>2-3 Months</strong>
                <span>Program duration</span>
              </div>
            </div>
            <div className="intro-fact">
              <FiMapPin />
              <div>
                <strong>Offline</strong>
                <span>Head Office, Satara</span>
              </div>
            </div>
            <div className="intro-fact">
              <FiBriefcase />
              <div>
                <strong>10 Tracks</strong>
                <span>Development, data, design, cloud and security</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--muted">
        <div className="container">
          <SectionHeading
            label="Available Programs"
            title="Choose your track"
            subtitle="Every track combines guided learning with hands-on project work."
          />
          <div className="card-grid card-grid--3">
            {services.map((program, i) => {
              const Icon = program.icon;
              return (
                <motion.article
                  className="card program-card"
                  key={program.id}
                  data-aos="zoom-in"
                  data-aos-delay={((i % 3) + 1) * 100}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="program-card__head">
                    <div className="icon-box icon-box--sm">
                      <Icon />
                    </div>
                    <h3>{program.shortName}</h3>
                  </div>
                  <div className="program-card__meta">
                    <span>
                      <FiClock /> 2-3 Months
                    </span>
                    <span>
                      <FiMapPin /> Offline (Head Office, Satara)
                    </span>
                  </div>
                  <ul className="check-list">
                    {program.skills.map((skill) => (
                      <li key={skill}>
                        <FiCheck /> {skill}
                      </li>
                    ))}
                  </ul>
                  <Button
                    to={`/contact?subject=internship&program=${encodeURIComponent(program.shortName)}`}
                    variant="primary"
                    size="block"
                  >
                    Apply Now <FiArrowRight />
                  </Button>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            label="What You Get"
            title="More than a certificate"
            subtitle="Everything you need to turn an internship into a career."
          />
          <div className="benefits">
            {benefits.map(({ icon: Icon, title, text }, i) => (
              <div className="benefit" key={title} data-aos="fade-up" data-aos-delay={((i % 3) + 1) * 100}>
                <div className="benefit__icon">
                  <Icon />
                </div>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--muted">
        <div className="container">
          <SectionHeading label="How It Works" title="From application to certification" />
          <ol className="steps">
            {steps.map(({ icon: Icon, title }, i) => (
              <li className="steps__item" key={title} data-aos="fade-up" data-aos-delay={i * 100}>
                <div className="steps__icon">
                  <Icon />
                </div>
                <span className="steps__num">Step {i + 1}</span>
                <h3>{title}</h3>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading label="Intern Voices" title="What our interns say" />
          <div className="card-grid card-grid--3">
            {testimonials.map((t, i) => (
              <figure className="card testimonial" key={t.initials} data-aos="zoom-in" data-aos-delay={(i + 1) * 100}>
                <span className="testimonial__mark" aria-hidden="true">
                  &ldquo;
                </span>
                <blockquote>{t.quote}</blockquote>
                <figcaption>
                  <span className="avatar" aria-hidden="true">
                    {t.initials}
                  </span>
                  <span>
                    <strong>{t.name}</strong>
                    <small>{t.meta}</small>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-banner" data-aos="fade-up">
        <div className="cta-banner__pattern" aria-hidden="true" />
        <div className="container cta-banner__inner">
          <div>
            <span className="eyebrow eyebrow--light">Next Batch</span>
            <h2>Seats are limited in every batch</h2>
            <p>Apply now and our team will get in touch to schedule your interview.</p>
          </div>
          <Button to="/contact?subject=internship" variant="accent">
            Apply for Internship <FiArrowRight />
          </Button>
        </div>
      </section>
    </Page>
  );
}

export default Internships;
