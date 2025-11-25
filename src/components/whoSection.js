export default function WhoSection() {
  const tags = [
    "Tech Solutions",
    "IT Consulting",
    "Web Solutions",
    "Business Growth",
    "Product Design",
  ];

  return (
    <section className="who-section">
      <div className="who-container">
        <div className="left-content">
          <div className="bg-who-text">WHO</div>

          <h2 className="who-title">
            We’re Awards Winning <br />
            Modern Business Solutions <br />
            Agency
          </h2>

          <p className="description">
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem
            accusantium doloremque laudantium totam rem aperiam eaque ipsa quae
            ab illo inventore veritatis architecto beatae
          </p>

          <div className="tag-grid">
            {tags.map((tag, index) => (
              <span className="tag" key={index}>
                <span className="circle-icon"></span>
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="right-img">
          <img src="/images/who.png" alt="Phone Illustration" />
        </div>
      </div>
    </section>
  );
}
