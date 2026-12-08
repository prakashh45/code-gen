import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView, animate } from 'framer-motion';
import { FiArrowRight, FiUsers, FiBriefcase, FiAward } from 'react-icons/fi';
import { Page, Button, SectionHeading, ServiceIcon } from '../components/Shared';
import { services, featuredServiceIds } from '../data/siteData';
import { techLogos, featuredTech } from '../data/techLogos';

const stats = [
  { value: 50, suffix: '+', label: 'Projects Delivered' },
  { value: 500, suffix: '+', label: 'Students Trained' },
  { value: 10, suffix: '+', label: 'Technologies' },
  { value: 4, suffix: '+', label: 'Years Experience' },
];

const reasons = [
  {
    icon: FiUsers,
    title: 'Industry Expert Mentors',
    text: 'Learn from developers who ship client work every week, not from slides. Every intern gets direct code reviews and one-on-one guidance.',
  },
  {
    icon: FiBriefcase,
    title: 'Real Project Experience',
    text: 'Interns work on live briefs and internal products using the same tools, workflows and deadlines our development team follows.',
  },
  {
    icon: FiAward,
    title: 'Placement Assistance',
    text: 'Resume reviews, mock interviews and referrals help you turn the skills and portfolio you build here into your first tech role.',
  },
];

const heroEase = [0.22, 1, 0.36, 1];
const heroItem = (delay) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: heroEase },
});

function Counter({ value, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    const controls = animate(0, value, {
      duration: 1.8,
      ease: 'easeOut',
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref} className="stat__value">
      {display}
      <span className="stat__suffix">{suffix}</span>
    </span>
  );
}

function CodeWindow() {
  return (
    <motion.div
      className="code-window"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.35, ease: heroEase }}
      aria-hidden="true"
    >
      <div className="code-window__bar">
        <span className="dot dot--red" />
        <span className="dot dot--amber" />
        <span className="dot dot--green" />
        <span className="code-window__file">career.js</span>
      </div>
      <pre className="code-window__body">
        <code>
          <span className="c-line"><span className="c-key">const</span> <span className="c-var">intern</span> = <span className="c-key">new</span> <span className="c-fn">Developer</span>({'{'}</span>
          <span className="c-line">  city: <span className="c-str">'Satara'</span>,</span>
          <span className="c-line">  stack: [<span className="c-str">'React'</span>, <span className="c-str">'Spring'</span>, <span className="c-str">'Flutter'</span>],</span>
          <span className="c-line">{'}'});</span>
          <span className="c-line"> </span>
          <span className="c-line"><span className="c-com">{'// mentorship + real client projects'}</span></span>
          <span className="c-line"><span className="c-key">await</span> intern.<span className="c-fn">build</span>(<span className="c-str">'production apps'</span>);</span>
          <span className="c-line"><span className="c-key">await</span> intern.<span className="c-fn">getCertified</span>();</span>
          <span className="c-line"> </span>
          <span className="c-line"><span className="c-key">return</span> intern.<span className="c-fn">launchCareer</span>(); <span className="c-cursor" /></span>
        </code>
      </pre>
      <div className="code-window__badge code-window__badge--top">
        <strong>Live Projects</strong>
        <span>Built with real clients</span>
      </div>
      <div className="code-window__badge code-window__badge--bottom">
        <strong>Offline Mentorship</strong>
        <span>Head office, Satara</span>
      </div>
    </motion.div>
  );
}

function Home() {
  const featured = featuredServiceIds.map((id) => services.find((s) => s.id === id));

  return (
    <Page>
      <section className="hero">
        <div className="hero__bg" aria-hidden="true">
          <div className="hero__grid" />
          <div className="hero__blob hero__blob--1" />
          <div className="hero__blob hero__blob--2" />
        </div>
        <div className="container hero__inner">
          <div className="hero__content">
            <motion.span className="eyebrow eyebrow--pill" {...heroItem(0)}>
              Software Development &amp; IT Training, Satara
            </motion.span>
            <motion.h1 {...heroItem(0.1)}>
              We Build Software.
              <br />
              <span className="text-gradient">We Build Careers.</span>
            </motion.h1>
            <motion.p className="hero__lead" {...heroItem(0.2)}>
              CodeGen Technologies designs and develops web, mobile and data solutions for growing
              businesses, and runs hands-on internships where students learn by working on the same
              kind of projects alongside our team.
            </motion.p>
            <motion.div className="hero__actions" {...heroItem(0.3)}>
              <Button to="/services" variant="primary">
                Our Services <FiArrowRight />
              </Button>
              <Button to="/internships" variant="secondary">
                Join Internship
              </Button>
            </motion.div>
          </div>
          <CodeWindow />
        </div>
      </section>

      <section className="stats">
        <div className="container">
          <div className="stats__grid">
            {stats.map((stat, i) => (
              <div className="stat" key={stat.label} data-aos="fade-up" data-aos-delay={i * 100}>
                <Counter value={stat.value} suffix={stat.suffix} />
                <span className="stat__label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            label="What We Do"
            title="Engineering services across the modern stack"
            subtitle="Whether you need a product built or a skill learned, the same team of practising developers is behind both."
          />
          <div className="card-grid card-grid--3">
            {featured.map((service, i) => {
              return (
                <motion.article
                  className="card service-card"
                  key={service.id}
                  data-aos="zoom-in"
                  data-aos-delay={((i % 3) + 1) * 100}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                >
                  <ServiceIcon service={service} />
                  <h3>{service.shortName}</h3>
                  <p>{service.short}</p>
                </motion.article>
              );
            })}
          </div>
          <div className="section__footer" data-aos="fade-up">
            <Link to="/services" className="text-link">
              View All Services <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--muted">
        <div className="container">
          <SectionHeading
            label="Our Tech Stack"
            title="Technologies we teach and build with"
            subtitle="The same tools our developers use on client projects are the ones our students learn, hands-on, from day one."
          />
          <ul className="tech-wall">
            {featuredTech.map((name, i) => {
              const { icon: Icon, color } = techLogos[name];
              return (
                <li
                  className="tech-wall__item"
                  key={name}
                  style={{ '--brand': color }}
                  data-aos="zoom-in"
                  data-aos-delay={(i % 6) * 50}
                >
                  <Icon aria-hidden="true" />
                  <span>{name}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            label="Why CodeGen"
            title="Learning that looks like real work"
            subtitle="Our training is shaped by the projects we deliver, so what you practise here is what companies actually expect."
          />
          <div className="card-grid card-grid--3">
            {reasons.map(({ icon: Icon, title, text }, i) => (
              <div
                className="feature"
                key={title}
                data-aos={i === 0 ? 'fade-right' : i === 2 ? 'fade-left' : 'fade-up'}
                data-aos-delay={(i + 1) * 100}
              >
                <div className="feature__icon">
                  <Icon />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-banner" data-aos="fade-up">
        <div className="cta-banner__pattern" aria-hidden="true" />
        <div className="container cta-banner__inner">
          <div>
            <span className="eyebrow eyebrow--light">Internships Open</span>
            <h2>Kickstart Your Tech Career</h2>
            <p>
              Two to three months of offline, mentor-led training at our Satara office, with a
              certificate and real projects for your portfolio.
            </p>
          </div>
          <Button to="/internships" variant="accent">
            Apply for Internship <FiArrowRight />
          </Button>
        </div>
      </section>
    </Page>
  );
}

export default Home;
