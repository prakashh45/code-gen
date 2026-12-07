import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiChevronRight } from 'react-icons/fi';

const MotionLink = motion.create(Link);

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.25, ease: 'easeIn' } },
};

export function Page({ children, className = '' }) {
  return (
    <motion.main
      className={`page ${className}`}
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {children}
    </motion.main>
  );
}

export function Button({ to, href, variant = 'primary', size, children, className = '', ...rest }) {
  const classes = `btn btn--${variant} ${size ? `btn--${size}` : ''} ${className}`.trim();
  const motionProps = {
    whileHover: { scale: 1.05 },
    whileTap: { scale: 0.98 },
    transition: { duration: 0.2, ease: 'easeOut' },
  };

  if (to) {
    return (
      <MotionLink to={to} className={classes} {...motionProps} {...rest}>
        {children}
      </MotionLink>
    );
  }
  if (href) {
    return (
      <motion.a href={href} className={classes} {...motionProps} {...rest}>
        {children}
      </motion.a>
    );
  }
  return (
    <motion.button className={classes} {...motionProps} {...rest}>
      {children}
    </motion.button>
  );
}

export function SectionHeading({ label, title, subtitle, align = 'center', light = false }) {
  return (
    <div
      className={`section-heading section-heading--${align} ${light ? 'section-heading--light' : ''}`}
      data-aos="fade-up"
    >
      {label && <span className="eyebrow">{label}</span>}
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

export function PageHeader({ title, crumb, subtitle }) {
  return (
    <section className="page-header">
      <div className="page-header__bg" aria-hidden="true">
        <span className="glyph glyph--1">&lt;/&gt;</span>
        <span className="glyph glyph--2">{'{ }'}</span>
        <span className="glyph glyph--3">=&gt;</span>
      </div>
      <div className="container page-header__inner">
        <motion.nav
          className="breadcrumb"
          aria-label="Breadcrumb"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link to="/">Home</Link>
          <FiChevronRight aria-hidden="true" />
          <span aria-current="page">{crumb}</span>
        </motion.nav>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
