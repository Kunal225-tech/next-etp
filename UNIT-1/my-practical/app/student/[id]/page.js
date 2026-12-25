export default async function student({params}) {
    const {id} = await params;
    return(
        <>
        <div>
            <h1>Student id: {id}</h1>
        </div>
        </>
    )
}