'use client';

import { useState } from 'react';
import { Play, Quote } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { writtenTestimonials, videoTestimonials, type VideoTestimonial, type WrittenTestimonial } from '@/data/testimonials';
import { extractYouTubeId, youTubeThumbnail, youTubeEmbedUrl } from '@/lib/youtube';

function VideoCard({ video }: { video: VideoTestimonial }) {
  const [hovered, setHovered] = useState(false);
  const [playing, setPlaying] = useState(false);
  const id = extractYouTubeId(video.youtubeUrl);
  if (!id) return null;
  const active = hovered || playing;
  return (
    <article
      className="relative min-h-[480px] overflow-hidden rounded-[24px] bg-navy shadow-sm md:min-h-[560px]"
      onMouseEnter={() => {
        if (window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) setHovered(true);
      }}
      onMouseLeave={() => setHovered(false)}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setHovered(false); }}
    >
      {active ? (
        <iframe
          src={`${youTubeEmbedUrl(id)}&autoplay=1&mute=1&playsinline=1&loop=1&playlist=${id}`}
          title={video.title}
          className="absolute inset-0 h-full w-full"
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label={`Play ${video.title}`} className="absolute inset-0 h-full w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={youTubeThumbnail(id)} alt={video.title} className="h-full w-full object-cover" />
          <span className="absolute inset-0 flex items-center justify-center bg-black/15">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-navy"><Play className="ml-1 h-7 w-7 fill-current" /></span>
          </span>
        </button>
      )}
      {!active && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/70 to-transparent px-7 pt-20 pb-8 text-white">
          <p className="text-lg font-medium leading-relaxed">{video.title}</p>
          <h3 className="mt-6 font-display text-3xl font-semibold">{video.customerName}</h3>
          <p className="mt-2 text-xs font-semibold tracking-widest text-white/75 uppercase">{video.project}</p>
        </div>
      )}
      {playing && <button type="button" onClick={() => { setPlaying(false); setHovered(false); }} className="absolute top-3 right-3 rounded-full bg-navy px-4 py-2 text-sm text-white">Stop video</button>}
    </article>
  );
}

function EmptyCard({ video = false }: { video?: boolean }) {
  return (
    <div className={`flex min-h-[480px] flex-col justify-between rounded-[24px] border p-8 md:min-h-[560px] ${video ? 'border-navy/10 bg-navy text-white' : 'border-navy/10 bg-[#eeecdf] text-navy'}`}>
      <span className="text-xs font-semibold tracking-[0.2em] uppercase">{video ? 'Video feedback' : 'Client feedback'}</span>
      <div>
        {video ? <Play className="mb-6 h-10 w-10 text-gold" /> : <Quote className="mb-6 h-10 w-10 text-gold-deep" />}
        <p className="font-display text-3xl">{video ? 'Client videos coming soon.' : 'Client stories coming soon.'}</p>
      </div>
      <p className="text-sm opacity-60">SKD Group</p>
    </div>
  );
}

export default function Testimonials({ written, video }: { written?: WrittenTestimonial[]; video?: VideoTestimonial[] }) {
  // CMS data arrives as props from the server page; without them the local
  // data in src/data/testimonials.ts is used (see src/lib/content.ts).
  const writtenList = written ?? writtenTestimonials;
  const videoList = video ?? videoTestimonials;
  return (
    <section className="bg-[#faf8f5] py-20 md:py-28">
      <div className="wrap">
        <SectionHeading eyebrow="Client Feedback" title="In Their Words." copy="Stories and experiences from our clients." />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {videoList.length > 0 ? <VideoCard video={videoList[0]} /> : <EmptyCard video />}
          {writtenList.length > 0 ? writtenList.map((story) => (
            <article key={story.id} className="flex min-h-[480px] flex-col rounded-[24px] border border-navy/10 bg-[#eeecdf] p-8 text-navy md:min-h-[560px]">
              <Quote className="h-9 w-9 shrink-0 text-gold-deep" />
              <blockquote className="mt-8 flex-1 text-xl leading-[1.7]">&ldquo;{story.quote}&rdquo;</blockquote>
              <div className="mt-10 flex items-end justify-between gap-4">
                <div><h3 className="font-display text-3xl font-semibold">{story.name}</h3><p className="mt-3 text-xs font-semibold tracking-widest text-muted uppercase">{story.project}</p></div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {story.image && <img src={story.image} alt={story.name} className="h-16 w-16 rounded-2xl object-cover" />}
              </div>
            </article>
          )) : <EmptyCard />}
          {videoList.length > 1 ? videoList.slice(1).map((video) => <VideoCard key={video.id} video={video} />) : <EmptyCard video />}
        </div>
      </div>
    </section>
  );
}
