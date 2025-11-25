export default function PartnersSection() {
  return (
    <section className="partners-section">
      <div className="partners-content">
        <div className="bg-word">BRAND</div>
        <img src="/images/curve.png" className="line-brand" />

        <h2 className="main-title">
          We’ve More Then <span>254+</span> <br />
          Global Partners
        </h2>

        <p className="side-text">
          Sed ut perspiciatis unde omnis natus error voluptatem santium
          doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo
          inventore veritatis quasi architecto beatae vitae
        </p>
      </div>

      <div className="underline"></div>

      <div className="logos">
        <img src="/images/brand1.png" width={200} height={200} />
        <img src="/images/brand2.png" width={200} height={200} />
        <img src="/images/brand3.png" width={200} height={200} />
        <img src="/images/brand4.png" width={200} height={200} />
        <img src="/images/brand5.png" width={200} height={200} />
      </div>
    </section>
  );
}
