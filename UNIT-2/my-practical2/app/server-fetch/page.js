export default async function ProductsPage() {

  const response = await fetch(
    'https://fakestoreapi.com/products',
    { cache: 'no-store' }
  );

  if (!response.ok) {
    throw new Error('Failed to fetch products');
  }

  const products = await response.json();

  return (
    <div>
      <h1>Our Products</h1>

      {products.map((product) => (
        <div key={product.id}>
          <h2>{product.title}</h2>
          <p>${product.price}</p>
        </div>
      ))}
    </div>
  );
}