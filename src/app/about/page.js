import Link from 'next/link';

export default function About(){
    return(
        <main style={{padding: "2rem"}}>    
            <h1>About Me</h1>
            <p>
                Hello! I'm Lareb Khalid, a passionate Frontend Developer and Designer with a knack for creating engaging and user-friendly web applications. With expertise in React and Next.js, I strive to build scalable and efficient solutions that meet the needs of users and businesses alike.
            </p>
            <p>
                When I'm not coding, I enjoy exploring new design trends, learning about emerging technologies, and contributing to open-source projects. My goal is to continuously improve my skills and deliver high-quality work that makes a difference.
            </p>    

        <Link href="/">Back to Home</Link>
        </main>
    )
}