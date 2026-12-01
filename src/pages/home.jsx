import projects from "../data/projects";
import ProjectCard from "../components/ui/projectCard/projectCard";

function Home() {
    return (
        <div className="page-container">
            {projects.map((project) => (
                <ProjectCard
                    key={project.id}
                    project={project}
                />
            ))}
        </div>
    );
}

export default Home;