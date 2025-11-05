import Link from 'next/link';

const Projects = [
    { id: 1, name: "Scrum Board", description: 'A personal portfolio website built with Next.js and Tailwind CSS to showcase my projects and skills.'},
    { id: 2, name: "Travel App", description: 'An online store built with React and Redux, featuring product listings, shopping cart, and checkout functionality.'},
    { id: 3, name: "Movie App", description: 'A blogging platform developed using Next.js and Markdown, allowing users to create and share blog posts easily.' },
];

export default function ProjectsPage() {
    return (
        <main style={{ padding: "2rem" }}>
            <h1>My Projects</h1>
            <ul>
                {Projects.map((project) => (
                    <li key={project.id}>
                        <Link href={`/Projects/${project.name.replace(/\s+/g, '-')}`}>
                            {project.name}
                        </Link> - {project.description}
                    </li>
                ))}
            </ul>
            <Link href="/">Back to Home</Link>
        </main>
    );
}
