const features = [
  {
    image: "/images/explore2.png",
    title: "Business Growth",
    description: "Sed perspiciatis unde omnis natus error voluptatem",
  },
  {
    image: "/images/explore3.png",
    title: "User Research",
    description: "Sed perspiciatis unde omnis natus error voluptatem",
  },
  {
    image: "/images/explore4.png",
    title: "Big Data Solution",
    description: "Sed perspiciatis unde omnis natus error voluptatem",
  },
  {
    image: "/images/explore5.png",
    title: "Product Design",
    description: "Sed perspiciatis unde omnis natus error voluptatem",
  },
];

export default function FeaturesSection() {
  return (
    <section className="features-section">
      <div className="features-container">
        <div className="features-left">
          <img src="/images/explore1.png" width={120} height={450} alt="" />
          <img src="/images/explore.png" width={362} height={576} alt="" />
        </div>

        <div className="features-right">
          <div className="features-bg-text">FEATURE</div>
          <img src="/images/curve.png" className="line-feature" />
          <h2 className="features-title">
            Explore Our <br />
            Professional <span>Business Solutions</span>
          </h2>

          <div className="features-list">
            {features.map((f, i) => (
              <div className="feature-item" key={i}>
                <div className="feature-icon">
                  {f.image && (
                    <img src={f.image} alt={f.title} height={60} width={60} />
                  )}
                </div>

                <div>
                  <h4>{f.title}</h4>
                  <p>{f.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
