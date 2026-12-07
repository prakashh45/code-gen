import React from 'react';
import { Link } from 'react-router-dom';
import {
  FiMapPin,
  FiPhone,
  FiMail,
  FiClock,
  FiLinkedin,
  FiInstagram,
  FiFacebook,
  FiYoutube,
} from 'react-icons/fi';
import Logo from './Logo';
import { company, navLinks, services } from '../data/siteData';

// Placeholder profile URLs: replace with the company's real pages before launch.
const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: FiLinkedin },
  { label: 'Instagram', href: 'https://www.instagram.com/', icon: FiInstagram },
  { label: 'Facebook', href: 'https://www.facebook.com/', icon: FiFacebook },
  { label: 'YouTube', href: 'https://www.youtube.com/', icon: FiYoutube },
];

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo variant="footer" />
          <p>
            A Satara-based software studio that builds web, mobile and data products for
            businesses, and trains the developers who will build the next ones.
          </p>
          <div className="footer__socials">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="footer__social"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <div className="footer__col">
          <h4>Company</h4>
          <ul>
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h4>Services</h4>
          <ul>
            {services.slice(0, 6).map((s) => (
              <li key={s.id}>
                <Link to="/services">{s.shortName}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col footer__contact">
          <h4>Visit Us</h4>
          <ul>
            <li>
              <FiMapPin />
              <span>{company.address}</span>
            </li>
            <li>
              <FiPhone />
              <a href={company.phoneHref}>{company.phoneDisplay}</a>
            </li>
            <li>
              <FiMail />
              <a href={company.emailHref}>{company.email}</a>
            </li>
            <li>
              <FiClock />
              <span>{company.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <span>
            &copy; {year} {company.name}. All rights reserved.
          </span>
          <span>{company.tagline}</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
