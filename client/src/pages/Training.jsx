const tracks = [
  { title: "Solar Installation Certification", duration: "6 weeks / 42 hours", summary: "Hands-on foundations for safe and professional solar installation.", topics: ["Photovoltaic system fundamentals", "Electrical safety standards", "Panel mounting techniques", "System commissioning", "Troubleshooting and maintenance"] },
  { title: "Advanced Solar Technician", duration: "3 weeks", summary: "Advanced design, storage and troubleshooting skills.", topics: ["Battery storage systems", "Hybrid system design", "Inverter configuration", "Grid integration", "Performance optimization"] },
  { title: "Solar Sales and Consulting", duration: "2 weeks", summary: "Technical sales and customer engagement for solar professionals.", topics: ["Technical product knowledge", "Customer needs analysis", "System cost calculation", "Project proposals", "Customer consultation"] },
];
const videos = [
  ["/trainingvid1.mp4", "Solar safety and installation training"],
  ["/trainingvid2.mp4", "Solar technician workshop"],
  ["/trainingvid3.mp4", "Solar sales training session"],
];
export default function Training({ settings }) {
  return (
    <main className="sunpeak-page">
      <header className="sunpeak-page-heading">
        <span className="eyebrow">Learn with SunPeak</span>
        <h1>Professional solar training</h1>
        <p>Practical courses for new entrants and experienced technicians. Upcoming dates are scheduled based on demand; contact SunPeak for availability.</p>
      </header>
      <div className="sunpeak-feature-grid">
        {tracks.map((track) => <article className="sunpeak-course" key={track.title}><span className="eyebrow">{track.duration}</span><h2>{track.title}</h2><p>{track.summary}</p><ul>{track.topics.map((topic) => <li key={topic}>{topic}</li>)}</ul><a className="btn" href={`https://wa.me/${settings.wa}?text=${encodeURIComponent(`Hi SunPeak, I would like the next schedule and enrollment information for ${track.title}.`)}`} target="_blank" rel="noreferrer">Ask about enrollment</a></article>)}
      </div>
      <section className="sunpeak-process">
        <h2>Training videos and class highlights</h2>
        <div className="sunpeak-video-grid">{videos.map(([src, title]) => <article className="card" key={src}><video controls preload="metadata" poster="/thumbnail.png"><source src={src} type="video/mp4" />Your browser does not support video playback.</video><h3>{title}</h3></article>)}</div>
        <div className="sunpeak-photo-grid">{[1, 2, 3, 4, 5, 6, 7].map((n) => <img src={`/trainingimg${n}.jpg`} alt={`SunPeak training session ${n}`} loading="lazy" key={n} />)}</div>
      </section>
      <aside className="sunpeak-note"><h2>Scheduling and enrollment</h2><p>Sessions are scheduled based on demand and instructor availability. Basic technical knowledge can help but is not required; SunPeak’s original training information says course materials are provided. Ask the team directly about upcoming dates, certification details and group or corporate training options.</p><a className="btn" href={`https://wa.me/${settings.wa}?text=${encodeURIComponent("Hi SunPeak, please share your upcoming solar training schedule and enrollment details.")}`} target="_blank" rel="noreferrer">Request schedule on WhatsApp</a></aside>
    </main>
  );
}
