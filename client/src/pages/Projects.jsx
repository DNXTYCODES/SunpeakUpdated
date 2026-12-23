const reviews = [
  { name: "Adebayo Okon", role: "Homeowner", text: "SunPeak transformed our power situation completely. From 2 hours of electricity daily to 24/7 solar power - life changing!", location: "Uselu, Benin", date: "October 2025", image: "/solar7.jpg" },
  { name: "Ngozi Chukwu", role: "Restaurant Owner", text: "Our diesel costs dropped 80% after solar installation. Best investment for our Benin restaurant!", location: "Ugbowo, Benin", date: "November 2025", image: "/solar8.jpg" },
  { name: "Emeka Industries", role: "Manufacturing Company", text: "1MW solar plant installed with zero downtime. Professional team that understood industrial needs in Edo State.", location: "Sapele Road, Benin", date: "November 2025", image: "/solar6.jpg" },
];
const videos = [
  ["xm33O4bcYL4", "SunPeak solar on national television"],
  ["aj-ZN6G6IfA", "Solar installation for a school in Benin"],
  ["NgbInijlVpE", "Solar installation on a roof"],
  ["ne0J_uf-3gc", "SunPeak solar training class"],
  ["hS4PWUW0nlM", "SunPeak customer testimonial"],
  ["x5s6uIw1bo8", "SunPeak customer testimonial"],
  ["bMQpewdkK5U", "SunPeak customer testimonial"],
  ["rOVx_LYw8xU", "SunPeak customer testimonial"],
  ["JZcr7Ao0m00", "SunPeak customer testimonial"],
  ["1Y_oPW1GCEI", "SunPeak customer testimonial"],
  ["hXqBafV6wL8", "SunPeak customer testimonial"],
];
export default function Projects() {
  return (
    <main className="sunpeak-page">
      <header className="sunpeak-page-heading"><span className="eyebrow">Our work</span><h1>Projects and customer stories</h1><p>Solar installations and customer feedback featured on SunPeak’s original website.</p></header>
      <section className="sunpeak-process"><h2>Customer reviews</h2><div className="sunpeak-review-grid">{reviews.map((review) => <article className="sunpeak-review card" key={review.name}><img src={review.image} alt={`${review.role} solar project`} /><div><span className="sunpeak-stars" aria-label="5 out of 5 stars">★★★★★</span><h3>{review.name}</h3><p className="eyebrow">{review.role} · {review.location}</p><blockquote>“{review.text}”</blockquote><small>{review.date}</small></div></article>)}</div></section>
      <section className="sunpeak-process"><h2>Video stories and installations</h2><div className="sunpeak-video-grid">{videos.map(([id, title]) => <article className="card" key={id}><div className="sunpeak-embed"><iframe src={`https://www.youtube-nocookie.com/embed/${id}`} title={title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div><h3>{title}</h3><p>Benin City, Edo State</p></article>)}</div></section>
      <section className="sunpeak-process"><h2>Project gallery</h2><div className="sunpeak-photo-grid">{["solar1.jpg", "solar2.jpg", "solar3.jpg", "solar4.jpg", "solar5.jpg", "solar6.jpg", "solar7.jpg", "solar8.jpg", "add1.jpg", "add2.jpg", "add3.jpg", "add4.jpg", "add5.jpg", "i1.jpg", "i2.jpg", "i3.jpg"].map((image) => <img src={`/${image}`} alt="SunPeak solar project" loading="lazy" key={image} />)}</div></section>
      <section className="sunpeak-process"><h2>Package price-list images</h2><div className="sunpeak-price-image-grid">{["pl1.png", "pl2.png", "pl3.png"].map((image) => <img src={`/${image}`} alt="SunPeak original solar package price list" loading="lazy" key={image} />)}</div></section>
      <section className="sunpeak-cert"><h2>Certification</h2><p>SunPeak displays its certification on the original site; contact the company to verify applicable qualifications and certification details.</p><img src="/cert.png" alt="SunPeak solar certification document" loading="lazy" /></section>
    </main>
  );
}
