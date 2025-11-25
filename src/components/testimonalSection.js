import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

export default function TestimonialCarousel() {
  const testimonials = [
    {
      text: "Sed ut perspiciatis unde natus error sit voluptatem accusantium laudantium totam aperiam eaque abillo beatae vitae.",
      name: "Richard S. Brooks",
      role: "CEO & Founder",
    },
    {
      text: "Sed ut perspiciatis unde natus error sit voluptatem accusantium laudantium totam aperiam eaque abillo beatae vitae.",
      name: "Gars G. Bernhardt",
      role: "CEO & Founder",
    },
    {
      text: "Dolorem ipsum quia dolor sit amet, consectetur adipisci velit sed quia non numquam eius modi tempora.",
      name: "Ariana M. Dsouza",
      role: "Product Manager",
    },
    {
      text: "Dolorem ipsum quia dolor sit amet, consectetur adipisci velit sed quia non numquam eius modi tempora.",
      name: "Ariana M. Dsouza",
      role: "Product Manager",
    },
  ];

  return (
    <div className="testimonial-section">
      <div style={{ position: "relative" }}>
        <h1 className="bg-text">SAY'S</h1>
        <img src="/images/curve.png" className="says-line" />
      </div>

      <h2 className="says-title">
        People’s Say About Our <br />
        Support & Services
      </h2>

      <Swiper
        modules={[Pagination, Autoplay]}
        pagination={{ clickable: true }}
        autoplay={{ delay: 3500 }}
        loop={true}
        spaceBetween={40}
        slidesPerView={3}
        className="testimonial-slider"
        breakpoints={{
          0: { slidesPerView: 1 },
          640: { slidesPerView: 1 }, 
          768: { slidesPerView: 2 }, 
          1024: { slidesPerView: 3 },
        }}
      >
        {testimonials.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="card">
              <div className="quote">
                <img src="/images/says1.png" alt="Quote Icon" />
              </div>
              <p className="text">{item.text}</p>

              <div className="profile">
                <div>
                  <strong>{item.name}</strong>
                  <span>{item.role}</span>
                </div>
                <div>
                  <img src="/images/says2.png" alt="Quote Icon" />
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
