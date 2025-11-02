import Link from "next/link";


export default function Home(){
  return(
    <main style={{padding: "2rem"}}>
      <h1>Hi, I am Lareb Khalid</h1>
      <h2>Frontend Developer & Designer</h2>
      <p>I love building creative, scaleable, and logical web applications using React
      and Next.js.
      </p>

      <nav style={{marginTop:"2rem"}}>
        <Link href="/about">About</Link>| {""}
        <Link href="/projects">Projects</Link>| {""}
        <Link href="/contact">Contact</Link>
      </nav>
    </main>
  )
}