import { prisma } from "@/lib/prisma";

export async function GET() {
    const students = await prisma.student.findMany();
    return Response.json(students);
}
export async function POST(req) {
  const body = await req.json();

  const { name, email, age } = body;

  // Validation
  if (!name || !email || !age) {
    return Response.json(
      { message: "All fields are required" },
      { status: 400 }
    );
  }

  if (!email.includes("@")) {
    return Response.json(
      { message: "Invalid email" },
      { status: 400 }
    );
  }

  if (age < 16) {
    return Response.json(
      { message: "Age must be at least 16" },
      { status: 400 }
    );
  }

  const student = await prisma.student.create({
    data: { name, email, age }
  });

  return Response.json(student);
}