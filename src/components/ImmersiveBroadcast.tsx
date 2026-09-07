import { ExternalLink, Play, Radio, Sparkles } from 'lucide-react';

const VIDEO_ID = import.meta.env.VITE_YOUTUBE_VIDEO_ID || 'daw8xhaGj2s';

export function ImmersiveBroadcast() {
  return (
    <section className="broadcast-stage tilt-card" aria-labelledby="broadcast-title">
      <div className="broadcast-copy">
        <div className="section-kicker"><Radio size={14} /> SAN ANDREAS WIDE BROADCAST</div>
        <h2 id="broadcast-title" className="font-gta-heading text-3xl sm:text-4xl text-white">THE INTRODUCTION</h2>
        <p>Watch the official Rockstar introduction in an embedded player while you browse the compendium. The preview stays inside this page instead of opening a separate YouTube tab.</p>
        <div className="broadcast-meta"><span><Sparkles size={14} /> IN-APP PREVIEW</span><a href={`https://www.youtube.com/watch?v=${VIDEO_ID}`} target="_blank" rel="noreferrer">Open source video <ExternalLink size={13} /></a></div>
      </div>
      <div className="broadcast-screen">
        <div className="broadcast-screen-bezel" />
        <iframe
          title="Grand Theft Auto San Andreas: The Introduction"
          src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?rel=0&modestbranding=1&playsinline=1`}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
        <div className="broadcast-playmark"><Play size={16} fill="currentColor" /></div>
      </div>
    </section>
  );
}
