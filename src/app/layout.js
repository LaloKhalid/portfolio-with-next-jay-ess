import "./globals.css";

export const metadata = {
  title: "Lareb | Portfolio",
  description: "Frontend developer portfolio built with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header style={{ padding: "1rem", background: "#0070f3", color: "white" }}>
          <h2>Lareb Khalid</h2>
        </header>

        {children}

        <footer style={{ padding: "1rem", textAlign: "center", background: "#eee" }}>
          © {new Date().getFullYear()} Lareb Khalid
        </footer>
      </body>
    </html>
  );
}
