import { useEffect, useState } from "react";
import productsData from "../data";
import ProductCard from "./ProductCard";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setProducts(productsData);
      setLoading(false);
    }, 1000);
  }, []);

  const categories = ["All", ...new Set(productsData.map(p => p.category))];

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === "All" || p.category === category)
  );

  return (
    <section className="container py-5">
      <h2>Latest at eGov</h2>

      <input
        className="form-control my-3"
        placeholder="Search..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        className="form-select mb-4"
        onChange={(e) => setCategory(e.target.value)}
      >
        {categories.map(c => <option key={c}>{c}</option>)}
      </select>

      {loading ? (
        <p>Loading...</p>
      ) : filtered.length === 0 ? (
        <p>No results found</p>
      ) : (
        <div className="row g-4">
          {filtered.map(item => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </section>
  );
}