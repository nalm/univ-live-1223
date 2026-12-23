#!/usr/bin/env node
// Usage: node scripts/merge-feed.mjs <patch.json>
// Patch shape: { checked_at, current_status?, status?, source_coverage?,
//                schedule_notes?, final_summary?, items: [ ...new items ] }
// Dedupes by id and url, sorts newest first, syncs data/feed.json and public/data.json.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const patchPath = process.argv[2];
if (!patchPath) {
  console.error("patch json path required");
  process.exit(1);
}
const feed = JSON.parse(readFileSync(join(root, "data/feed.json"), "utf8"));
const patch = JSON.parse(readFileSync(patchPath, "utf8"));

// 출처 탭은 news|x|youtube|community|sns 다섯 가지뿐이라 instagram·threads는 sns로 정규화한다
const normalizeSource = (i) => {
  if (i.source_type === "instagram" || i.source_type === "threads") i.source_type = "sns";
};
feed.items.forEach(normalizeSource);

const seenIds = new Set(feed.items.map((i) => i.id));
const seenUrls = new Set(feed.items.map((i) => i.url));
let added = 0;
for (const item of patch.items ?? []) {
  if (!item.id || !item.url || !item.title) continue;
  normalizeSource(item);
  if (seenIds.has(item.id) || seenUrls.has(item.url)) continue;
  feed.items.push(item);
  seenIds.add(item.id);
  seenUrls.add(item.url);
  added += 1;
}
feed.items.sort((a, b) => String(b.time).localeCompare(String(a.time)));

const checkedAt = patch.checked_at ?? new Date().toISOString();
feed.last_checked_at = checkedAt;
if (added > 0 || patch.current_status || patch.final_summary) {
  feed.updated_at = checkedAt;
}
if (patch.current_status) feed.current_status = patch.current_status;
if (patch.status) feed.status = patch.status;
if (patch.source_coverage) {
  if (Array.isArray(patch.source_coverage)) {
    feed.source_coverage = patch.source_coverage;
  } else if (typeof patch.source_coverage === "string") {
    // 문자열로 오면 기존 목록에 한 줄로 덧붙인다 (페이지 오류 방지)
    const prev = Array.isArray(feed.source_coverage) ? feed.source_coverage : [];
    feed.source_coverage = [
      ...prev.filter((r) => r.source !== "최근 회차"),
      { source: "최근 회차", status: "확인", note: patch.source_coverage },
    ];
  }
}
if (Array.isArray(patch.schedule_notes)) feed.schedule_notes = patch.schedule_notes;
if (Array.isArray(patch.schedule)) feed.schedule = patch.schedule;
if (patch.final_summary) feed.final_summary = patch.final_summary;

const out = JSON.stringify(feed, null, 2) + "\n";
writeFileSync(join(root, "data/feed.json"), out);
writeFileSync(join(root, "public/data.json"), out);
console.log(JSON.stringify({ added, total: feed.items.length, updated_at: feed.updated_at, last_checked_at: feed.last_checked_at }));
