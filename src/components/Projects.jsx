function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      description: "Built using React.",
      image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=400&fit=crop"
    },
    {
      title: "Smart Home Dashboard",
      description: "IoT Monitoring Application.",
      image: "https://images.unsplash.com/photo-1558002038-1055907df827?w=600&h=400&fit=crop"
    }
  ];

  return (
    <section id="projects" className="section">

      <h2>Projects</h2>

      <div className="project-grid">

        {projects.map((project,index) => (

          <div className="project-card" key={index}>

            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
            />

            <h3>{project.title}</h3>

            <p>{project.description}</p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Projects;