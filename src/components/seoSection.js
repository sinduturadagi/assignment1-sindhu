import { useState } from "react";

export default function SEOSection() {
  const faqData = [
    {
      title: "Why SEO Growth Business Strategy?",
      content:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed vitae voluptate odio, voluptas dicta impedit.",
    },
    {
      title: "How We Help Your Projects?",
      content:
        "We help businesses grow with data-driven SEO strategies, analytics and optimization techniques.",
    },
    {
      title: "Why SEO Growth Business Strategy?",
      content:
        "SEO helps increase visibility, traffic, and brand awareness with long-term benefits.",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  const toggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="seo-container">
      <div>
        <div className="left">
          <h1 className="seo-bg-text">SEO</h1>
          <img src="/images/curve.png" className="seo-line" />
          <h1 className="title">
            Manage Business SEO <br /> Optimization Easily
          </h1>

          <p className="sub-text">
            Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse
            quam molestiae consequatur vel illum.
          </p>
        </div>

        <div className="accordion">
          {faqData.map((item, index) => (
            <div key={index} className="accordion-item">
              <button
                className="accordion-header"
                onClick={() => toggle(index)}
              >
                {item.title}
                <span>{activeIndex === index ? "-" : "+"}</span>
              </button>

              {activeIndex === index && (
                <div className="accordion-content">
                  <p>{item.content}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="right">
        <img
          src="/images/seo1.png"
          alt="SEO Illustration"
          width={400}
          height={400}
        />
      </div>
    </section>
  );
}
