export default function ProductList({ products, onEdit, onDelete }) {
  return (
    <div>
      {products.map((p) => (
        <div key={p.id} style={{ border: "1px solid", margin: 10, padding: 10 }}>
          <h3>{p.name}</h3>
          <p>{p.price}</p>
          <p>{p.category}</p>
          <p>{p.description}</p>
          <p>{p.inStock ? "In Stock" : "Out of Stock"}</p>

          <button onClick={() => onEdit(p)}>Edit</button>
          <button onClick={() => onDelete(p.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}