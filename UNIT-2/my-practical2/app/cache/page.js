export default async function CachePage() {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/posts",
    {
      next: { revalidate: 120 }
    }
  );

  const posts = await res.json();

  return (
    <div>
      <h1>Cached Posts</h1>

      {posts.slice(0, 5).map(post => (
        <p key={post.id}>{post.title}</p>
      ))}
    </div>
  );
}