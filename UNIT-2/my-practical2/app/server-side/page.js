export default async function Page() {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts/1')
    const data = await res.json()

    return (
        <div>
            <h1>{data.title}</h1>
            <p>{data.body}</p>
        </div>
    )
}