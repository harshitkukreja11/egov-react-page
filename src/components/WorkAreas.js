function WorkAreas() {
  return (
    <section className="work-section">
      <div className="container">
        <div className="work-card">
          <div className="row gy-4 align-items-center">
            <div className="col-lg-4">
              <h2>
                Big problems need <strong>bold approaches</strong>
              </h2>

              <div className="work-tabs">
                <button>Public Health</button>
                <button>Public Finance</button>
                <button>Local Governance</button>
                <button>Water & Sanitation</button>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="stat-card teal-card">
                <h3>210+</h3>
                <p>Cities using open digital solutions</p>
                <a href="/">Read More</a>
                <img src="https://via.placeholder.com/260x170" alt="" />
              </div>
            </div>

            <div className="col-lg-4">
              <div className="stat-card blue-card">
                <h3>2 Bn</h3>
                <p>Cumulative transactions processed</p>
                <a href="/">Read More</a>
                <img src="https://via.placeholder.com/260x170" alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WorkAreas;