function CTA() {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="row align-items-center gy-5">
          <div className="col-lg-6">
            <h5>DIGIT by eGov Foundation</h5>
            <h2>Our open source technology-for-good platform</h2>
            <p>
              DIGIT enables governments to deliver better public services
              through reusable, scalable and open-source digital infrastructure.
            </p>
            <a href="/" className="btn white-btn">Explore Platform</a>
          </div>

          <div className="col-lg-6 text-center">
            <img
              src="https://via.placeholder.com/560x430"
              alt="platform"
              className="img-fluid cta-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default CTA;