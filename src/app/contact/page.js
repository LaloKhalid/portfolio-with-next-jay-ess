import Link from "next/link";

export default function Contact() {
  return (
    <main style={{ padding: "2rem" }}>
      <h1>Contact Me</h1>
      <p>Email: <a href="mailto:lareb@example.com">lareb@example.com</a></p>
      <p>LinkedIn: <a href="https://linkedin.com/in/your-profile" target="_blank">your-profile</a></p>
      <p>GitHub: <a href="https://github.com/yourusername" target="_blank">yourusername</a></p>
      <Link href="/">← Back to Home</Link>
    </main>
  );
}
