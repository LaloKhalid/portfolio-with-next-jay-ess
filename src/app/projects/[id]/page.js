// renders specific project page


import { useParams } from 'next/navigation';

export default function ProjectPage() {
  const params = useParams(); // useParams gets dynamic route values
  const { id } = params;

  const projects = {
    'Scrum Board': { title: 'Scrum Board', description: 'My portfolio built with Next.js' },
    'Travel App': { title: 'Travel App', description: 'A simple chat application' },
    'Movie App': { title: 'Movie App', description: 'A fun browser game demo' },
  };

  const project = projects[id];

  if (!project) return <p>Project not found!</p>;

  return (
    <div>
      <h1>{project.title}</h1>
      <p>{project.description}</p>
    </div>
  );
}
