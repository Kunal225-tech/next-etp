import Link from "next/link";

export default function DashboardLayout({ children }) {
  return (
    <div>
      <h1>Dashboard</h1>

      <nav>
        <Link href="/dashboard">Home</Link>
        {" | "}
        <Link href="/dashboard/settings">Settings</Link>
        {" | "}
        <Link href="/dashboard/profile">Profile</Link>
      </nav>

      <hr />

      {children}
    </div>
  );
}