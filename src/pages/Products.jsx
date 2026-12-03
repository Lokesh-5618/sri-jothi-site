
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import useScrollReveal from '../hooks/useScrollReveal';
import HeroBgSlider from '../components/HeroBgSlider';

const products = [
  {
    num: '01',
    title: 'Grains & staples',
    desc: 'Rice, wheat, and sugar sourced in bulk or prepared for retail.',
    images: [
      'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1518843875459-f738682238a6?auto=format&fit=crop&w=1000&q=85',
    ],
  },
  {
    num: '02',
    title: 'Spices & masala',
    desc: 'Authentic Indian spices and blends, whole or ground to spec.',
    images: [
      'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&w=1000&q=85',
    ],
  },
  {
    num: '03',
    title: 'Edible Oils & Indian Ghee',
    desc: 'A range of cooking oils and traditional Indian ghee, available in bulk and retail-ready packaging.',
    images: [
      'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=1000&q=85',
    ],
  },
  {
    num: '04',
    title: 'Coconut products',
    desc: 'Coconut oil, desiccated coconut, and related coconut goods.',
    images: [
      'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1550828520-4cb496926fc9?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1580984969071-a8da5656c2fb?auto=format&fit=crop&w=1000&q=85',
    ],
  },
  {
    num: '05',
    title: 'Fresh fruits (seasonal)',
    desc: 'Seasonal Indian fruit exports, subject to availability.',
    images: [
      'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=85',
    ],
  },
  {
    num: '06',
    title: 'Kitchenware & Indian Hotel Appliances',
    desc: 'HORECA supplies, including traditional and modern Indian kitchenware, commercial hotel appliances, and food service equipment.',
    images: [
      'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1556911261-6bd341186b2f?auto=format&fit=crop&w=1000&q=85',
    ],
  },
  {
    num: '07',
    title: 'Seasonal FMCG items',
    desc: 'A rotating range of Indian FMCG products based on demand.',
    images: [
      'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1604719312566-8912e9c8a213?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1543168256-418811576931?auto=format&fit=crop&w=1000&q=85',
    ],
  },
];

function ProductImageSlider({ images, title }) {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reduceMotion || images.length < 2) return undefined;

    const timer = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % images.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, [images]);

  return (
    <div
      className="product-card-media product-image-slider"
      aria-label={`${title} image gallery`}
    >
      {images.map((image, index) => (
        <img
          key={image}
          src={image}
          alt={`${title} product photography ${index + 1}`}
          className={`product-slide${index === activeImage ? ' is-active' : ''}`}
          loading="eager"
          decoding="async"
          onError={(event) => {
            const fallback = images[0];

            if (event.currentTarget.src !== fallback) {
              event.currentTarget.onerror = null;
              event.currentTarget.src = fallback;
            }
          }}
          aria-hidden={index !== activeImage}
        />
      ))}

      <div className="product-slide-dots" aria-hidden="true">
        {images.map((image, index) => (
          <span
            key={image}
            className={index === activeImage ? 'is-active' : ''}
          />
        ))}
      </div>
    </div>
  );
}

export default function Products() {
  useScrollReveal();

  return (
    <>
      {/* HERO */}
      <section className="page-hero">
        <HeroBgSlider />

        <div className="wrap" data-stagger>
          <p className="eyebrow reveal">Products</p>

          <h1 className="text-reveal reveal">
            <span>
              A wide range of Indian products, sourced and prepared to order.
            </span>
          </h1>

          <p className="reveal">
            Explore our main categories below. Tell us your market and required
            volumes, and we’ll prepare a tailored catalogue and quotation,
            including products not listed here.
          </p>
        </div>
      </section>

      {/* PRODUCT LISTING */}
      <section>
        <div className="wrap">
          <div className="product-grid reveal-stagger">
            {products.map((product) => (
              <div className="product-card reveal" key={product.title}>
                <div className="product-card-body">
                  <span className="product-card-num">
                    {product.num}
                  </span>

                  <h3>{product.title}</h3>

                  <p>{product.desc}</p>

                  <Link className="tag" to="/contact">
                    Request a quote

                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M7 17L17 7M17 7H7M17 7v10" />
                    </svg>
                  </Link>
                </div>

                <ProductImageSlider
                  images={product.images}
                  title={product.title}
                />
              </div>
            ))}

            {/* CUSTOM PRODUCT CARD */}
            <div className="product-card highlight reveal">
              <div className="product-card-body">
                <span className="product-card-num">08</span>

                <h3>Not seeing what you need?</h3>

                <p>
                  If it's an Indian FMCG product, there's a good chance
                  we can source it.
                </p>

                <Link className="tag" to="/contact">
                  Ask us

                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 17L17 7M17 7H7M17 7v10" />
                  </svg>
                </Link>
              </div>

              <div className="product-card-media product-card-media-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CUSTOMIZATION BANNER */}
      <section className="callout">
        <div className="wrap">
          <h2 className="reveal">
            Want it under your own brand?
          </h2>

          <p className="reveal">
            Your label, your pack size, your packaging. We prepare every order
            exactly as you ask, according to your country’s requirements,
            before it leaves India.
          </p>

          <Link to="/customization" className="btn cta reveal">
            See How Customization Works →
          </Link>
        </div>
      </section>
    </>
  );
}
