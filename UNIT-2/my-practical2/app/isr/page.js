export default async function Products() {
  const res = await fetch(
    "https://api.example.com/products",
    {
      next: { revalidate: 60 }
    }
  );

  const products = await res.json();
  return (
    <div>
      {products.map(product => (
        <h2 key={product.id}>{product.name}</h2>
      ))}
    </div>
  );
}