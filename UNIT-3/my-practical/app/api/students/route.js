import {students} from "../../data";
//GET
export async function GET(request) {
    return Response.json(students);
}

//POST
export async function POST(request) {
    const body = await request.json();
    students.push(body);
    return Response.json({ message: "Student added successfully" , students});
}

