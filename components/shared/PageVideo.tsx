import type { PageVideo as PageVideoData } from "@/lib/types";
import { JsonLd } from "@/components/shared/JsonLd";
import { ContentNeededPlaceholder } from "@/components/shared/ContentNeededPlaceholder";
import { SHOW_MEDIA_PLACEHOLDERS } from "@/lib/feature-flags";
import { ConsentYouTube } from "@/components/shared/ConsentEmbeds";

/**
 * Renders every video attached to a page (via the page_videos Supabase
 * table — see supabase/migrations/0005_page_videos.sql). Per Dr Anavil's
 * instruction (2026-09-12): shows a visible "Video Needed" card instead
 * of nothing when a page has no video yet, prompting 3-4 videos to be
 * added via /admin/videos, so this is safe to drop into any page
 * template unconditionally either way.
 *
 * Uses the standard youtube.com embed domain (not youtube-nocookie.com)
 * on purpose — plays here count toward the real YouTube video's view
 * count, which is the whole point for a doctor building his own channel.
 */
export function PageVideo({ videos }: { videos: PageVideoData[] }) {
  if (videos.length === 0) {
    if (!SHOW_MEDIA_PLACEHOLDERS) return null;
    return (
      <div className="bg-cream-bg px-5 py-8 print:hidden">
        <ContentNeededPlaceholder
          kind="video"
          description="Add 3-4 videos for this page — e.g. a doctor introduction, a condition explainer, a patient-experience walkthrough. Add via /admin/videos."
        />
      </div>
    );
  }

  return (
    <section className="bg-cream-bg px-5 py-12 print:hidden">
      <div className="mx-auto max-w-4xl space-y-10">
        {videos.map((video) => {
          const videoSchema = {
            "@context": "https://schema.org",
            "@type": "VideoObject",
            name: video.title,
            description: video.caption,
            thumbnailUrl: `https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`,
            embedUrl: `https://www.youtube.com/embed/${video.youtubeId}`,
          };

          return (
            <div key={video.id}>
              <JsonLd data={videoSchema} />
              <h2 className="font-serif text-xl text-navy md:text-2xl">{video.title}</h2>
              <div className="mt-4 aspect-video w-full overflow-hidden rounded-sm border border-border-amber">
                {/* youtube.com iframe only after cookie consent or a "Play video" click (Q42). */}
                <ConsentYouTube
                  youtubeId={video.youtubeId}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                />
              </div>
              {/*
                Search engines and AI tools cannot watch the video, but
                they can read this — always shown alongside it, never
                instead of it (Trust & Sales Playbook ch.8).
              */}
              <p className="mt-3 text-[15px] leading-relaxed text-text-mid">{video.caption}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
