import { useEffect, useMemo, useState } from "react";
import latestData from "../data";

function Latest() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setItems(latestData);
      setLoading(false);
    }, 900);

    return () => clearTimeout(timer);
  }, []);

  const categories = ["All", ...new Set(latestData.map((item) => item.category))];

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchName = item.name.toLowerCase().includes(search.toLowerCase());
      const matchCategory = category === "All" || item.category === category;

      return matchName && matchCategory;
    });
  }, [items, search, category]);

  return (
    <section className="latest-section">
      <div className="container">
        <div className="section-heading">
          <h2>
            Latest at <strong>eGov</strong>
          </h2>
          <p>Explore latest products, stories and resources.</p>
        </div>

        <div className="filter-box">
          <input
            type="text"
            placeholder="Search by name..."
            className="form-control"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="form-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((cat) => (
              <option key={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {loading ? (
          <div className="loading-box">
            <div className="spinner-border text-info"></div>
            <p>Loading latest resources...</p>
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="no-result-box">
            <h4>No results found</h4>
            <p>Try another keyword or category.</p>
          </div>
        ) : (
          <div className="row gy-4">
            {filteredItems.map((item) => (
              <div className="col-md-6 col-lg-4" key={item.id}>
                <article className="product-card">
                  <img src={item.image} alt={item.name} />
                  <div className="product-body">
                    <span>{item.category}</span>
                    <h5>{item.name}</h5>
                    <p>{item.price}</p>
                    <button className="btn primary-btn btn-sm">Read More</button>
                  </div>
                </article>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Latest;