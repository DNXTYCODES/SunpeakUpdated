import { REVIEWS as reviews, YOUTUBE_VIDEOS as videos } from "../data/stories";
import YouTubeEmbed from "../YouTubeEmbed";

export default function Projects() {
  return (
    <main className="sunpeak-page">
      <header className="sunpeak-page-heading"><span className="eyebrow">Our work</span><h1>Projects and customer stories</h1><p>Solar installations and customer feedback featured on SunPeak’s original website.</p></header>
      <section className="sunpeak-process"><h2>Customer reviews</h2><div className="sunpeak-review-grid">{reviews.map((review) => <article className="sunpeak-review card" key={review.name}><img src={review.image} alt={`${review.role} solar project`} /><div><span className="sunpeak-stars" aria-label="5 out of 5 stars">★★★★★</span><h3>{review.name}</h3><p className="eyebrow">{review.role} · {review.location}</p><blockquote>“{review.text}”</blockquote><small>{review.date}</small></div></article>)}</div></section>
      <section className="sunpeak-process"><h2>Video stories and installations</h2><div className="sunpeak-video-grid">{videos.map(([id, title]) => <article className="card" key={id}><YouTubeEmbed id={id} title={title} /><h3>{title}</h3><p>Benin City, Edo State</p></article>)}</div></section>
      <section className="sunpeak-process"><h2>Project gallery</h2><div className="sunpeak-photo-grid">{["solar1.jpg", "solar2.jpg", "solar3.jpg", "solar4.jpg", "solar5.jpg", "solar6.jpg", "solar7.jpg", "solar8.jpg", "add1.jpg", "add2.jpg", "add3.jpg", "add4.jpg", "add5.jpg", "i1.jpg", "i2.jpg", "i3.jpg"].map((image) => <img src={`/${image}`} alt="SunPeak solar project" loading="lazy" key={image} />)}</div></section>
      <section className="sunpeak-process"><h2>Package price-list images</h2><div className="sunpeak-price-image-grid">{["pl1.webp", "pl2.webp", "pl3.webp"].map((image) => <img src={`/${image}`} alt="SunPeak original solar package price list" loading="lazy" key={image} />)}</div></section>
      <section className="sunpeak-cert"><h2>Certification</h2><p>SunPeak displays its certification on the original site; contact the company to verify applicable qualifications and certification details.</p><img src="/cert.webp" alt="SunPeak solar certification document" loading="lazy" /></section>
    </main>
  );
}
