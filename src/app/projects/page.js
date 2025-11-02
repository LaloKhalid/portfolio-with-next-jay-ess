import Link from 'next/link';

const Projects = [
    { name: "Portfolio Website", description: 'A personal portfolio website built with Next.js and Tailwind CSS to showcase my projects and skills.'},
    { name: "E-commerce Store", description: 'An online store built with React and Redux, featuring product listings, shopping cart, and checkout functionality.'},
    { name: "Blog Platform", description: 'A blogging platform developed using Next.js and Markdown, allowing users to create and share blog posts easily.' },
];


export default function ProjectsPage(){
    return(
        <main style={{padding: "2rem"}}>    
            <h1>My Projects</h1>
            <ul>
                {Projects.map((project, index) => (
                    <li key={index} style={{marginBottom: "1.5rem"}}>
                        <h2>{project.name}</h2>
                        <p>{project.description}</p>
                        <a href={project.link} target="_blank" rel="noopener noreferrer">View Project</a>
                    </li>
                ))}
            </ul>
        <Link href="/">Back to Home</Link>
        </main>
    )
}