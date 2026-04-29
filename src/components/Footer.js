function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row gy-4">
          <div className="col-lg-4">
            <h4><span>e</span>Gov</h4>
            <p>
              Catalysing digital transformation in public service delivery at
              speed and scale.
            </p>
          </div>

          <div className="col-lg-4">
            <h5>Useful Links</h5>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/">Our Impact</a></li>
              <li><a href="/">Resources</a></li>
              <li><a href="/">Contact Us</a></li>
            </ul>
          </div>

          <div className="col-lg-4">
            <h5>Subscribe Now</h5>
            <div className="subscribe-box">
              <input type="email" placeholder="Enter your email" />
              <button>→</button>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        © 2026 eGov. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;