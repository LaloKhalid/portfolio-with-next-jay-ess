"use client";

import { useState } from "react";

export default function ContactPage() {
  const [name, setName] = useState(""); // initialize state
  const [email, setEmail] = useState(""); // another state if needed
  const [message, setMessage] = useState(""); // for contact message

  return (
    <main style={{ padding: "2rem" }}>
      <h1>Contact Me</h1>
      <form>
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <textarea
          placeholder="Your Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button type="submit">Send</button>
      </form>
    </main>
  );
}
