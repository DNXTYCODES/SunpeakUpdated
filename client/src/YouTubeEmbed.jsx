import { useState } from "react";

// Click-to-play YouTube embed. Shows a thumbnail first (fast, no third-party
// scripts until the visitor presses play) and always offers a plain
// "Watch on YouTube" link in case a video owner has disabled embedding.
export default function YouTubeEmbed({ id, title }) {
  const [playing, setPlaying] = useState(false);
  const [thumbOk, setThumbOk] = useState(true);
  return (
    <div className="yt-embed">
      <div className="yt-frame">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            className="yt-thumb"
            onClick={() => setPlaying(true)}
            aria-label={`Play video: ${title}`}
          >
            {thumbOk && (
              <img
                src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
                alt=""
                loading="lazy"
                onError={() => setThumbOk(false)}
              />
            )}
            <span className="yt-play" aria-hidden="true" />
          </button>
        )}
      </div>
      <a
        className="yt-watch"
        href={`https://www.youtube.com/watch?v=${id}`}
        target="_blank"
        rel="noreferrer"
      >
        Watch on YouTube ↗
      </a>
    </div>
  );
}
