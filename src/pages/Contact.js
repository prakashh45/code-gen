import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FiMapPin, FiPhone, FiMail, FiClock, FiSend } from 'react-icons/fi';
import { Page, PageHeader, Button } from '../components/Shared';
import { company } from '../data/siteData';

const subjectOptions = {
  general: 'General Inquiry',
  service: 'Service Request',
  internship: 'Internship',
  other: 'Other',
};

const mapSrc =
  'https://maps.google.com/maps?q=' +
  encodeURIComponent('Powai Naka, Satara, Maharashtra 415001') +
  '&z=15&output=embed';

function buildInitialForm(params) {
  const subjectKey = params.get('subject');
  const program = params.get('program');
  return {
    name: '',
    email: '',
    phone: '',
    subject: subjectOptions[subjectKey] || subjectOptions.general,
    message: program ? `I would like to apply for the ${program} internship program.` : '',
  };
}

function Contact() {
  const [params] = useSearchParams();
  const [form, setForm] = useState(() => buildInitialForm(params));

  const update = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    window.alert(
      `Thank you, ${form.name.trim()}. Your message has been received. Our team will contact you within one working day.`
    );
    setForm(buildInitialForm(new URLSearchParams()));
  };

  return (
    <Page>
      <PageHeader
        title="Get in Touch"
        crumb="Contact"
        subtitle="Have a project in mind or want to join an internship? Tell us a little about it and we will get back to you."
      />

      <section className="section">
        <div className="container contact">
          <form className="card contact-form" onSubmit={handleSubmit} data-aos="fade-right">
            <h2>Send us a message</h2>
            <p className="contact-form__intro">We usually reply within one working day.</p>

            <div className="form-row">
              <div className="field">
                <label htmlFor="name">Full Name</label>
                <input id="name" name="name" type="text" autoComplete="name" required value={form.name} onChange={update} placeholder="Your name" />
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" autoComplete="email" required value={form.email} onChange={update} placeholder="you@example.com" />
              </div>
            </div>

            <div className="form-row">
              <div className="field">
                <label htmlFor="phone">Phone</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  pattern="[0-9+\s\-]{10,15}"
                  title="Enter a valid phone number (10-15 digits)"
                  value={form.phone}
                  onChange={update}
                  placeholder="10-digit mobile number"
                />
              </div>
              <div className="field">
                <label htmlFor="subject">Subject</label>
                <select id="subject" name="subject" value={form.subject} onChange={update}>
                  {Object.values(subjectOptions).map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="5" required value={form.message} onChange={update} placeholder="Tell us about your project or the program you are interested in" />
            </div>

            <Button type="submit" variant="primary">
              Send Message <FiSend />
            </Button>
          </form>

          <aside className="contact-info" data-aos="fade-left">
            <div className="card contact-card">
              <h2>Contact Information</h2>
              <ul>
                <li>
                  <span className="contact-card__icon"><FiMapPin /></span>
                  <div>
                    <strong>Office</strong>
                    <span>{company.address}</span>
                  </div>
                </li>
                <li>
                  <span className="contact-card__icon"><FiPhone /></span>
                  <div>
                    <strong>Phone</strong>
                    <a href={company.phoneHref}>{company.phoneDisplay}</a>
                  </div>
                </li>
                <li>
                  <span className="contact-card__icon"><FiMail /></span>
                  <div>
                    <strong>Email</strong>
                    <a href={company.emailHref}>{company.email}</a>
                  </div>
                </li>
                <li>
                  <span className="contact-card__icon"><FiClock /></span>
                  <div>
                    <strong>Working Hours</strong>
                    <span>{company.hours}</span>
                  </div>
                </li>
              </ul>
            </div>
            <div className="map">
              <iframe
                title="CodeGen Technologies location on Google Maps"
                src={mapSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </aside>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="contact-cta" data-aos="fade-up">
            <div>
              <h2>Ready to start your project?</h2>
              <p>Call or email us directly and speak with the team that will build it.</p>
            </div>
            <div className="contact-cta__actions">
              <Button href={company.phoneHref} variant="accent">
                <FiPhone /> {company.phoneDisplay}
              </Button>
              <Button href={company.emailHref} variant="outline-light">
                <FiMail /> {company.email}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Page>
  );
}

export default Contact;
