import dynamic from "next/dynamic";

const Dashboard = dynamic(
  () => import("./Dashboard"),
  {
    loading: () => <p>Loading Dashboard...</p>
  }
);

export default function Page() {
  return (
    <div>
      <h1>Code Splitting Example</h1>
      <Dashboard />
    </div>
  );
}