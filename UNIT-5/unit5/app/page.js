import Image from "next/image";

export const metadata = {
  title: "Student Portal",
  description: "Student Management System",
};
export default function Home() {
  return (
    <div>
      <h1>Student Portal</h1>

      <Image
        src="/student.png"
        alt="Student"
        width={300}
        height={200}
      />
    </div>
  );
}