function Hero() {
  return (
    <section className="hero-section">
      <div className="container">
        <div className="row align-items-center gy-5">
          <div className="col-lg-6">
            <h1>
              20 years of digital transformation in public service delivery
              <strong>It's possible.</strong>
            </h1>

            <p>
              Catalysts. Ecosystem builders. Problem solvers. At eGov, we are
              driven by the promise of open digital infrastructure and ecosystems
              to enable governments deliver accessible, inclusive and transparent
              services to every citizen.
            </p>

            <div className="hero-actions">
              <a href="/" className="btn primary-btn">Our Approach</a>
              <a href="/" className="btn secondary-btn">Our Impact</a>
            </div>
          </div>

          <div className="col-lg-6 text-center">
            <img
              src="https://via.placeholder.com/650x460"
              alt="eGov hero"
              className="img-fluid hero-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;