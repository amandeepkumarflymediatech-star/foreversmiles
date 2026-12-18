"use client";

import React, { useRef } from "react";
import { TESTIMONIAL_VIDEOS, type TestimonialVideo } from "@/data/galleryData";

export function TestimonialVideosClient({
  videos = TESTIMONIAL_VIDEOS,
}: {
  videos?: TestimonialVideo[];
}) {
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);

  const handlePlay = (activeIdx: number) => {
    videoRefs.current.forEach((vid, idx) => {
      if (vid && idx !== activeIdx && !vid.paused) {
        vid.pause();
      }
    });
  };

  return (
    <div className="testimonial-videos-grid">
      {videos.map((video, idx) => (
        <article key={video.id || idx} className="testimonial-video-card">
          <div className="testimonial-video-wrap">
            <video
              ref={(el) => {
                videoRefs.current[idx] = el;
              }}
              className="testimonial-video-player"
              controls
              preload="none"
              poster={video.poster}
              playsInline
              onPlay={() => handlePlay(idx)}
            >
              <source src={video.src} type={video.type || "video/mp4"} />
              Your browser does not support HTML5 video.
            </video>
          </div>
        </article>
      ))}
    </div>
  );
}
