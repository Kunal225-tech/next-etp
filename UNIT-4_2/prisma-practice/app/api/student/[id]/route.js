import { prisma } from "@/lib/prisma";

export async function GET(req, { params }) {
    const { id } = await params;
    const student = await prisma.student.findUnique({
        where: {
            id: Number(id)
        }
    })
    if (!student) {
        return Response.json({
            message: "Student not found"
        },
            {
                status: 404
            }
        )
    }
    return Response.json(student);
}

export async function PATCH(req, { params }) {
    const { id } = await params;
    const body = await req.json();
    const student = await prisma.student.update({
        where: {
            id: Number(id)
        },
        data: body
    })
    return Response.json(student);
}

export async function DELETE(req, { params }) {
    const {id} = await params;
    const student = await prisma.student.delete({
        where: {
            id: Number(id)
        }
    })
    return Response.json(student);
}
