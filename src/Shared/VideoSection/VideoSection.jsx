import { useRef, useState } from "react";
import { useLocation } from "react-router-dom";

const content = {
  bn: { title: "আমাদের সম্পর্কে সংক্ষেপে", video: "/videos/intro-bn.mp4", play: "ভিডিও চালান" },
  en: { title: "About us in brief", video: "/videos/intro-en.mp4", play: "Play video" },
};

function Player({ video, label }) {
  const videoRef = useRef(null);
  const [started, setStarted] = useState(false);

  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/15 bg-black">
      <video
        ref={videoRef}
        src={video}
        controls={started}
        playsInline
        preload="metadata"
        onPlay={() => setStarted(true)}
        className="h-full w-full"
      />

      {!started && (
        <button
          type="button"
          aria-label={label}
          onClick={() => videoRef.current.play()}
          className="group absolute inset-0 flex cursor-pointer items-center justify-center"
        >
          <span className="flex h-14 w-20 items-center justify-center rounded-2xl bg-black/70 transition group-hover:bg-red-600">
            <svg viewBox="0 0 24 24" className="h-8 w-8 fill-white">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}

export default function VideoSection() {
  const { pathname } = useLocation();
  const lang = /^\/en(\/|$)/.test(pathname) ? "en" : "bn";
  const { title, video, play } = content[lang];

  return (
    <section className="px-4 py-16">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-6 text-center text-3xl font-bold text-white">{title}</h2>
        <Player key={video} video={video} label={play} />
      </div>
    </section>
  );
}