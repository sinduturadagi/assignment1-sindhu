const projectsData = [
  {
    id: 1,
    image: "/images/project1.jpg",
    category: "Marketing",
    title: "Tech Website Solution",
  },
  {
    id: 2,
    image: "/images/project2.jpg",
    category: "Technology",
    title: "App Platform Integration",
  },
  {
    id: 3,
    image: "/images/project3.jpg",
    category: "Software",
    title: "Software Tools Development",
  },
];

const ProjectsSection = () => {
  const totalDots = 3;

  return (
    <section className="projects-section">
      <div className="content-container">
        <div className="background-overlay">PROJECTS</div>
        <img src="/images/curve.png" className="line-project" />
        <h2 className="main-title">
          Checkout our Recently
          <br />
          Completed Projects
        </h2>

        <div className="projects-scroller">
          {projectsData.map((project, index) => (
            <div
              key={project.id}
              className="project-card"
              style={{
                marginRight: index === projectsData.length - 1 ? "20px" : "0",
              }}
            >
              <img
                src={project.image}
                alt={project.title}
                className="card-image"
              />

              <div className="card-overlay">
                <span className="category">{project.category}</span>
                <div className="card-title-container">
                  <h4 className="card-title">{project.title}</h4>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="scroller-dots">
          {Array.from({ length: totalDots }).map((_, index) => (
            <span
              key={index}
              className={`dot ${index === 0 ? "active" : ""}`}
            ></span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
