import feed from "./videos.json";

export const site = {
  name: "Mind in Progress",
  tagline: "Progress, not perfection.",
  description:
    "Mind in Progress explores the science and psychology behind self-improvement — habits, mindset, focus, dopamine and emotional resilience — in calm, practical videos.",
  youtube: "https://www.youtube.com/@MindInProgress2523",
  youtubeSubscribe: "https://www.youtube.com/@MindInProgress2523?sub_confirmation=1",
  facebook: "https://www.facebook.com/mindinprogress2523/",
};

export type Video = (typeof feed.videos)[number];

export const videos = feed.videos;
export const shorts = feed.shorts;

export const thumb = (id: string, size: "maxresdefault" | "hqdefault" | "oar2" = "maxresdefault") =>
  `https://i.ytimg.com/vi/${id}/${size}.jpg`;

export const watchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;
export const shortUrl = (id: string) => `https://www.youtube.com/shorts/${id}`;

export const fmtDuration = (s: number | null) =>
  s == null ? "" : `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export const fmtDate = (d: string | null) =>
  d ? new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "";

export const topics = [
  { icon: "sprout", title: "Self-Improvement & Growth", text: "Small, honest steps toward a better version of yourself." },
  { icon: "brain", title: "Psychology & Human Behavior", text: "Why we think, feel and act the way we do — explained simply." },
  { icon: "mountain", title: "Mindset & Resilience", text: "Bend without breaking when life gets heavy." },
  { icon: "compass", title: "Self-Discipline & Motivation", text: "Keep promises to yourself, even on low-energy days." },
  { icon: "focus", title: "Productivity & Deep Focus", text: "Protect your attention in a world built to steal it." },
  { icon: "spark", title: "Dopamine & Habit Building", text: "Understand your reward system and rewire your routines." },
  { icon: "heart", title: "Emotional Intelligence", text: "Notice, name and navigate what's going on inside." },
] as const;
