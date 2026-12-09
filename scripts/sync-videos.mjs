#!/usr/bin/env node
// Refresh src/data/videos.json from the YouTube channel using yt-dlp.
// Usage: npm run sync   (requires `yt-dlp` on PATH)
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const CHANNEL = "https://www.youtube.com/@MindInProgress2523";
const OUT = fileURLToPath(new URL("../src/data/videos.json", import.meta.url));
const LIMIT = { videos: 12, shorts: 12 };

function list(tab) {
  const out = execFileSync(
    "yt-dlp",
    ["--no-warnings", "--flat-playlist", "--playlist-end", String(LIMIT[tab]), "--print", "%(id)s", `${CHANNEL}/${tab}`],
    { encoding: "utf8" },
  );
  return out.split("\n").filter(Boolean);
}

function details(ids) {
  if (!ids.length) return [];
  const out = execFileSync(
    "yt-dlp",
    ["--no-warnings", "--skip-download", "--dump-json", ...ids.map((id) => `https://www.youtube.com/watch?v=${id}`)],
    { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 },
  );
  return out
    .split("\n")
    .filter(Boolean)
    .map((line) => {
      const v = JSON.parse(line);
      const d = v.upload_date ?? "";
      return {
        id: v.id,
        title: v.title.replace(/\s*#\S+/g, "").trim(),
        description: (v.description ?? "").split("\n").find((l) => l.trim()) ?? "",
        published: d ? `${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6, 8)}` : null,
        duration: v.duration ?? null,
      };
    });
}

const data = {
  updatedAt: new Date().toISOString().slice(0, 10),
  videos: details(list("videos")),
  shorts: details(list("shorts")),
};
writeFileSync(OUT, JSON.stringify(data, null, 2) + "\n");
console.log(`Saved ${data.videos.length} videos and ${data.shorts.length} shorts to ${OUT}`);
