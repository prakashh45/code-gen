import React, { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowRight, FiX, FiCheck, FiSearch, FiCode, FiCheckCircle, FiUploadCloud } from 'react-icons/fi';
import { Page, PageHeader, SectionHeading, Button } from '../components/Shared';
import { services } from '../data/siteData';

const steps = [
  { icon: FiSearch, title: 'Discovery & Planning', text: 'We understand your goals, users and constraints, then agree on scope, timeline and budget.' },
  { icon: FiCode, title: 'Design & Development', text: 'Designs are approved before code. Development runs in short cycles with regular demos.' },
  { icon: FiCheckCircle, title: 'Testing & QA', text: 'Functional, cross-device and performance testing before anything reaches your users.' },
  { icon: FiUploadCloud, title: 'Deployment & Support', text: 'We launch, monitor and stay on hand for fixes, updates and future improvements.' },
];

function ServiceModal({ service, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.classList.add('no-scroll');
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.classList.remove('no-scroll');
    };
  }, [onClose]);

  const Icon = service.icon;

  return (
    <motion.div
      className="modal-backdrop"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <motion.div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="service-modal-title"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <button type="button" className="modal__close" onClick={onClose} aria-label="Close details">
          <FiX />
        </button>
        <div className="icon-box">
          <Icon />
        </div>
        <h3 id="service-modal-title">{service.name}</h3>
        <p>{service.description}</p>
        <p>{service.details}</p>
        <h4>What we cover</h4>
        <ul className="check-list">
          {service.skills.map((skill) => (
            <li key={skill}>
              <FiCheck /> {skill}
            </li>
          ))}
        </ul>
        <div className="tags">
          {service.tags.map((tag) => (
            <span className="tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>
        <div className="modal__actions">
          <Button to="/contact?subject=service" variant="primary">
            Discuss a Project
          </Button>
          <Button to="/internships" variant="secondary">
            Related Internship
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function Services() {
  const [active, setActive] = useState(null);
  const closeModal = useCallback(() => setActive(null), []);

  return (
    <Page>
      <PageHeader
        title="Our Services"
        crumb="Services"
        subtitle="Ten disciplines, one team. We build products for clients and train the next generation in the same technologies."
      />

      <section className="section">
        <div className="container">
          <SectionHeading
            label="Capabilities"
            title="What we can build for you"
            subtitle="Each service is backed by developers who deliver it for clients and teach it in our internship programs."
          />
          <div className="card-grid card-grid--2">
            {services.map((service, i) => {
              const Icon = service.icon;
              return (
                <motion.article
                  className="card service-detail"
                  key={service.id}
                  id={service.id}
                  data-aos="zoom-in"
                  data-aos-delay={((i % 2) + 1) * 100}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="service-detail__head">
                    <div className="icon-box">
                      <Icon />
                    </div>
                    <span className="service-detail__num">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                  <div className="tags">
                    {service.tags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <button type="button" className="text-link" onClick={() => setActive(service)}>
                    Learn More <FiArrowRight />
                  </button>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--muted">
        <div className="container">
          <SectionHeading
            label="How We Work"
            title="A clear process from idea to launch"
            subtitle="No surprises. You know what is happening at every stage of the project."
          />
          <ol className="process">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <li className="process__step" key={title} data-aos="fade-up" data-aos-delay={(i + 1) * 100}>
                <div className="process__icon">
                  <Icon />
                  <span className="process__num">{i + 1}</span>
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {createPortal(
        <AnimatePresence>
          {active && <ServiceModal service={active} onClose={closeModal} />}
        </AnimatePresence>,
        document.body
      )}
    </Page>
  );
}

export default Services;
