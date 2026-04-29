function Navbar() {
  return (
    <header className="main-header">
      <nav className="navbar navbar-expand-lg bg-white">
        <div className="container">
          <a href="/" className="navbar-brand">
            <span>e</span>Gov
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainMenu"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse justify-content-end" id="mainMenu">
            <ul className="navbar-nav align-items-lg-center gap-lg-3">
              <li className="nav-item"><a href="/" className="nav-link">About Us</a></li>
              <li className="nav-item"><a href="/" className="nav-link">Areas of Work</a></li>
              <li className="nav-item"><a href="/" className="nav-link">Products</a></li>
              <li className="nav-item"><a href="/" className="nav-link">Resources</a></li>
              <li className="nav-item">
                <a href="/" className="contact-btn">Contact Us</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;