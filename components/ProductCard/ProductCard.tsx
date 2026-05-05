export default function ProductCard({ image, title, description, price }: { image: string; title: string; description: string; price: number }) {
  return (
    <div className="card">
      <img src={image} alt={title} className="card-image" />
      <div className="card-body">
        <h3 className="card-title">{title}</h3>
        <p className="card-description">{description}</p>
        <span className="card-price">${price.toFixed(2)}</span>
      </div>
    </div>
  );
}