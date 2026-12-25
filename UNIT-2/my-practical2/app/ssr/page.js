export default async function Products() {
    const res = await fetch(
        "https://fakestoreapi.com/products",
        { cache: "no-store" }
    );
    const products = await res.json();
    return (
        <div>
            <h1>Products</h1>
            {products.map(product => (
                <h3 key={product.id}>{product.title}</h3>
            ))}
        </div>
    );
}