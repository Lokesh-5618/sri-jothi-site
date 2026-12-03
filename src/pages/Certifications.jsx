
import React from 'react';
import { Link } from 'react-router-dom';
import useScrollReveal from '../hooks/useScrollReveal';
import HeroBgSlider from '../components/HeroBgSlider';

const certifications = [
  {
    title: 'FSSAI',
    short: 'FSSAI',
    image: 'https://www.fssai.gov.in/upload/uploadfiles/files/FSSAI_Logo.png',
    description:
      "India's Food Safety and Standards Authority license — confirms food products meet national safety standards.",
  },
  {
    title: 'APEDA',
    short: 'APEDA',
    image: 'https://apeda.gov.in/apedawebsite/images/apeda_logo.png',
    description:
      'Agricultural & Processed Food Products Export Development Authority registration — required for exporting scheduled agricultural products from India.',
  },
  {
    title: 'RCMC',
    short: 'RCMC',
    image: null,
    description:
      'Registration-Cum-Membership Certificate — confirms registration with the relevant export promotion council.',
  },
  {
    title: 'Spice Board registration',
    short: 'SPICES',
    image: null,
    description:
      "Registration with India's Spices Board, required for exporting spice products internationally.",
  },
  {
    title: 'MSME',
    short: 'MSME',
    image: null,
    description:
      'Registration as a Micro, Small & Medium Enterprise under the Government of India.',
  },
  {
    title: 'FIEO membership',
    short: 'FIEO',
    image: null,
    description:
      "Membership with the Federation of Indian Export Organisations, India's apex export promotion body.",
  },
  {
    title: 'ISO / FSSC 22000',
    short: 'ISO',
    image: null,
    description:
      'International quality and food safety management system certification.',
  },
  {
    title: 'Organic certification',
    short: 'ORGANIC',
    image: null,
    description:
      'Confirms eligible products meet recognized organic farming and processing standards.',
  },
  {
    title: 'Coconut export registration',
    short: 'COCONUT',
    image: null,
    description:
      'Registration specific to exporting coconut-derived products from India.',
  },
];

function CertificationEmblem({ item }) {
  return (
    <div className="cert-badge" aria-label={`${item.title} emblem`}>
      {item.image ? (
        <img
          src={item.image}
          alt={`${item.title} emblem`}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
            e.currentTarget.nextElementSibling.style.display = 'flex';
          }}
        />
      ) : null}

      <div
        className="cert-emblem-fallback"
        style={{ display: item.image ? 'none' : 'flex' }}
        aria-hidden="true"
      >
        <span>{item.short}</span>
      </div>
    </div>
  );
}

export default function Certifications() {
  useScrollReveal();

  return (
    <>
      {/* HERO */}
      <section className="page-hero">
        <HeroBgSlider />

        <div className="wrap" data-stagger>
          <p className="eyebrow reveal">Certifications</p>

          <h1 className="text-reveal reveal">
            <span>
              Compliance you can verify, explained in plain terms.
            </span>
          </h1>

          <p className="reveal">
            Overseas buyers don't always recognize Indian certification
            names, so here's what each one actually means for your order.
          </p>
        </div>
      </section>

      {/* CERTIFICATION DETAILS */}
      <section aria-label="Certification details">
        <div className="wrap">
          <h2
            className="eyebrow reveal"
            style={{ marginBottom: '28px' }}
          >
            Our certifications
          </h2>

          <div className="cert-grid reveal-stagger">
            {certifications.map((item) => (
              <article
                className="cert-card reveal"
                key={item.title}
              >
                <CertificationEmblem item={item} />

                <h3>{item.title}</h3>

                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
