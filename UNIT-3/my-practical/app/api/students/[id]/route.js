import { students } from "../../../data";
// PUT
export async function PUT(req, { params }) {
    const { id } = await params;
    const data = await req.json();
    const updated = students.map(s =>
        s.id == id ? data : s
    );
    students.splice(0, students.length, ...updated);
    return Response.json(updated);
}

// PATCH
export async function PATCH(req, { params }) {
    const { id } = await params;
    const data = await req.json();

    const updated = students.map(s =>
        s.id == id ? { ...s, ...data } : s
    );

    students.splice(0, students.length, ...updated);

    return Response.json(updated);
}

// DELETE
export async function DELETE(req, { params }) {
    const { id } = await params;
    const updated = students.filter(s => s.id != id);
    students.splice(0, students.length, ...updated);
    return Response.json(updated);
}