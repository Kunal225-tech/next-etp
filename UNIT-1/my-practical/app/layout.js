export const metadata = {
  title: "My Practical App",
  description: "Learning Next.js",
};
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header>My Website</header>
        {children}
        <footer>Copyright 2026</footer>
      </body>
    </html>
  );
}