function ProductCard({ item }) {
  return (
    <div className="col-md-4">
      <div className="card shadow-sm h-100">
        <img src={item.image} className="card-img-top" alt={item.name} />
        <div className="card-body">
          <span className="text-info">{item.category}</span>
          <h5>{item.name}</h5>
          <p>{item.price}</p>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;