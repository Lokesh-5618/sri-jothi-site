      <section className="section reviews" id="reviews">
        <div className="wrap">
          <div className="home-section-head">
            <div className="eyebrow reveal">Reviews</div>
            <h2 className="display text-reveal reveal" data-stagger>
              <span>What buyers say</span>{' '}
              <span>about working with us.</span>
            </h2>
          </div>
        </div>
        <div className="reviews-carousel">
          <div className="reviews-track">
            {LOOPED_REVIEWS.map((r, i) => (
              <figure className="review-card" key={i} aria-hidden={i >= REVIEWS.length}>
                <div className="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
                <blockquote>{r.text}</blockquote>
                <figcaption><b>{r.name}</b><span>{r.role}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section contact-section" id="contact">
        <div className="wrap">
          <div className="home-section-head">
            <div className="eyebrow reveal">Let's move something</div>
            <h2 className="display text-reveal reveal" data-stagger>
              <span>Tell us what you need.</span>{' '}
              <span><em>We'll take it from India.</em></span>
            </h2>
          </div>
          <div className="contact-row">
            <p className="reveal">For B2B supply, private label or a custom sourcing requirement, start a conversation with the Sri Jothi team.</p>
            <Link className="btn cta reveal" to="/contact">Start an enquiry &rarr;</Link>
          </div>
        </div>
      </section>
    </>
  );
}
