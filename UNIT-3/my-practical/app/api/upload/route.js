export async function POST(req) {
    const formData = await req.formData();
    const file = formData.get("file");

    if(!file || file.size === 0){
        return Response.json({message: "No file"});
    }

    return Response.json({
        message: "File recieved",
        name: file.name,
        size: file.size
    })
}