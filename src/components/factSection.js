const facts = [
  {
    image: "/images/fact1.png",
    value: "150+",
    title: "Project Completed",
  },
  {
    image: "/images/fact2.png",
    value: "250+",
    title: "Satisfied Clients",
  },
  {
    image: "/images/fact3.png",
    value: "50+",
    title: "Expert Teams",
  },
];

const CompanyFacts = () => {
  return (
    <div className="facts-container">
      <div className="facts-left">
        <h1 className="bg-large">FACT</h1>
        <img src="/images/curve.png" className="line-fact" />
        <h2 className="facts-title">Let’s See Our Company Achievement</h2>
        <p className="facts-description">
          Sed ut perspiciatis unde omnis iste natus error sit voluptatem
          accusantium doloremque laudantium totam rem aperiam.
        </p>

        <div className="facts-cards">
          {facts.map((item, index) => (
            <div
              className="fact-card tilted"
              key={index}
              style={{ transform: `rotate(-5deg)` }}
            >
              <div className="fact-icon">
                <img src={item.image} alt="Description of image" />{" "}
              </div>
              <h3 className="fact-value">{item.value}</h3>
              <p className="fact-text">{item.title}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompanyFacts;
