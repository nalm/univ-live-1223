"use client";

import { useEffect, useMemo, useState } from "react";

type SourceType = "news" | "x" | "youtube" | "community" | "campus" | "sns";

type Item = {
  id: string;
  time: string;
  source_type: SourceType;
  source_name: string;
  title: string;
  summary: string;
  url: string;
  perspective: string;
  verified: boolean;
};

type Feed = {
  title: string;
  subtitle: string;
  status: string;
  updated_at: string;
  last_checked_at: string;
  current_status: string;
  schedule: { time: string; label: string; detail: string }[];
  schedule_notes?: string[];
  source_coverage?: { source: string; status: string; note: string }[];
  items: Item[];
  final_summary?: string | null;
};

const SOURCE_LABEL: Record<string, string> = {
  all: "전체",
  news: "언론",
  x: "X",
  youtube: "유튜브",
  community: "커뮤니티",
  campus: "대학 커뮤니티",
  sns: "인스타·스레드",
};

const SOURCE_STYLE: Record<string, { color: string; bg: string }> = {
  news: { color: "#1d4ed8", bg: "#e8eefc" },
  x: { color: "#111111", bg: "#ececec" },
  youtube: { color: "#c81e1e", bg: "#fdecec" },
  community: { color: "#7c3aed", bg: "#f1eafd" },
  campus: { color: "#0f766e", bg: "#e0f2f0" },
  sns: { color: "#db2777", bg: "#fde7f1" },
};

const PERSPECTIVES = ["전체", "규탄", "반대", "공방", "중립"];

function fmtTime(iso: string) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const hasTime = iso.includes("T");
  return new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    month: "numeric",
    day: "numeric",
    ...(hasTime
      ? { hour: "2-digit", minute: "2-digit", hour12: false }
      : {}),
  }).format(d);
}

function fmtClock(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(d);
}


function nextUpdateLabel(nowMs: number, status: string) {
  if (status === "closed") return "종료 (하루 정리 완료)";
  const hourlyStart = Date.parse("2026-12-22T19:00:00+09:00");
  const midnight = Date.parse("2026-12-23T00:00:00+09:00");
  const dayStart = Date.parse("2026-12-23T08:00:00+09:00");
  const dayEnd = Date.parse("2026-12-24T00:00:00+09:00");
  const finalAt = Date.parse("2026-12-24T00:10:00+09:00");
  if (nowMs < hourlyStart) return `${fmtClock(new Date(hourlyStart).toISOString())} 예정 (1시간 간격)`;
  if (nowMs < midnight) {
    const step = 60 * 60 * 1000;
    const next = Math.ceil((nowMs + 1) / step) * step;
    return `${fmtClock(new Date(next).toISOString())} 예정 (1시간 간격)`;
  }
  if (nowMs < dayStart) return `${fmtClock(new Date(dayStart).toISOString())} 예정 (15분 간격 시작)`;
  if (nowMs < dayEnd) {
    const step = 15 * 60 * 1000;
    const next = Math.ceil((nowMs + 1) / step) * step;
    return `${fmtClock(new Date(next).toISOString())} 예정 (15분 간격)`;
  }
  if (nowMs < finalAt) return `${fmtClock(new Date(finalAt).toISOString())} 하루 정리 예정`;
  return "종료 예정";
}

export default function Page() {
  const [feed, setFeed] = useState<Feed | null>(null);
  const [error, setError] = useState("");
  const [tab, setTab] = useState("all");
  const [perspective, setPerspective] = useState("전체");
  const [shown, setShown] = useState(20);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    let alive = true;
    async function load() {
      const stamp = Date.now();
      const urls = [
        `https://raw.githubusercontent.com/nalm/univ-live-1223/main/data/feed.json?t=${stamp}`,
        `/data.json?t=${stamp}`,
      ];
      let best: Feed | null = null;
      for (const url of urls) {
        try {
          const res = await fetch(url, { cache: "no-store" });
          if (!res.ok) continue;
          const data = (await res.json()) as Feed;
          if (
            !best ||
            Date.parse(data.updated_at || "") >
              Date.parse(best.updated_at || "")
          ) {
            best = data;
          }
        } catch {
          // try next source
        }
      }
      if (best) {
        // 형식이 어긋난 데이터가 와도 화면이 죽지 않게 정리
        if (!Array.isArray(best.items)) best.items = [];
        if (!Array.isArray(best.schedule)) best.schedule = [];
        if (!Array.isArray(best.schedule_notes)) best.schedule_notes = [];
        if (!Array.isArray(best.source_coverage)) best.source_coverage = [];
        if (alive) {
          setFeed(best);
          setError("");
        }
        return;
      }
      if (alive) setError("데이터를 불러오지 못했습니다. 잠시 뒤 자동으로 다시 시도합니다.");
    }
    load();
    const timer = setInterval(() => {
      load();
      setNow(Date.now());
    }, 30000);
    return () => {
      alive = false;
      clearInterval(timer);
    };
  }, []);

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: feed?.items.length ?? 0 };
    for (const item of feed?.items ?? []) {
      map[item.source_type] = (map[item.source_type] ?? 0) + 1;
    }
    return map;
  }, [feed]);

  const visible = useMemo(() => {
    return (feed?.items ?? []).filter((item) => {
      if (tab !== "all" && item.source_type !== tab) return false;
      if (perspective !== "전체" && item.perspective !== perspective) return false;
      return true;
    });
  }, [feed, tab, perspective]);

  if (!feed) {
    return (
      <main className="wrap">
        <header className="hero">
          <span className="live">LIVE</span>
          <h1>12·23 대학생 시국선언·행진 라이브</h1>
          <p>{error || "불러오는 중…"}</p>
        </header>
      </main>
    );
  }

  const nextEvent = feed.schedule.find(
    (event) => new Date(event.time).getTime() > now
  );
  const statusLabel =
    feed.status === "closed"
      ? "마감"
      : feed.status === "live"
        ? "LIVE"
        : "준비 중";

  return (
    <main className="wrap">
      <header className="hero compact">
        <div className="heroTop">
          <span className={feed.status === "closed" ? "live closed" : "live"}>
            {statusLabel}
          </span>
          <span className="updated">
            최종 업데이트 {fmtClock(feed.updated_at)} · 마지막 확인{" "}
            {fmtClock(feed.last_checked_at)} · 다음 업데이트{" "}
            {nextUpdateLabel(now, feed.status)} (한국 시간)
          </span>
        </div>
        <div className="titleRow">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="museChar" src="/muse.png" alt="뮤즈 캐릭터" />
          <div>
            <h1>{feed.title}</h1>
            <p className="credit">
              이 페이지는 <strong>Muse</strong>가 만들었습니다. 공개 출처를
              오늘은 1시간, 내일은 15분 간격으로 모아 정리합니다.{" "}
              <a href="/about">Muse로 이 페이지 만든 방법 알아보기</a>
            </p>
          </div>
        </div>
        {nextEvent ? (
          <p className="nextEvent">
            다음 일정: <strong>{fmtClock(nextEvent.time)}</strong>{" "}
            {nextEvent.label}
            {nextEvent.detail ? ` — ${nextEvent.detail}` : ""}
          </p>
        ) : null}
      </header>

      {feed.final_summary ? (
        <section className="finalBox">
          <h2>하루 정리</h2>
          {feed.final_summary.split("\n").filter(Boolean).map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </section>
      ) : null}

      <div className="refPanels" aria-label="참고 정보">
      <details className="panel">
        <summary>현재 상황 펼쳐보기</summary>
        <p className="panelBody">{feed.current_status}</p>
      </details>

      <details className="panel">
        <summary>일정 펼쳐보기</summary>
      <section className="schedule plain" aria-label="집회 일정">
                <ol>
          {feed.schedule.map((event) => {
            const passed = new Date(event.time).getTime() <= now;
            const isNext = nextEvent?.time === event.time && nextEvent?.label === event.label;
            return (
              <li key={`${event.time}-${event.label}`} className={passed ? "passed" : isNext ? "next" : ""}>
                <time>{fmtClock(event.time)}</time>
                <div>
                  <strong>{event.label}</strong>
                  {event.detail ? <span>{event.detail}</span> : null}
                </div>
                {isNext ? <em>다음</em> : passed ? <em>지남</em> : null}
              </li>
            );
          })}
        </ol>
        {feed.schedule_notes?.length ? (
          <ul className="notes">
            {feed.schedule_notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        ) : null}
      </section>

      </details>

      <details className="panel">
        <summary>보도·수집 현황 펼쳐보기</summary>
      {Array.isArray(feed.source_coverage) && feed.source_coverage.length ? (
        <section className="coverage plain" aria-label="수집 범위">
                    <ul>
            {feed.source_coverage.map((row) => (
              <li key={row.source}>
                <strong>{row.source}</strong> — {row.status}. {row.note}
              </li>
            ))}
          </ul>
          <p>
            공개 출처만 모아 링크와 요지로 정리합니다. 커뮤니티 글은 작성자를
            표시하지 않으며, 확인되지 않은 내용은 미확인으로 표시합니다. 참가
            인원 등 수치는 출처의 추산 주체를 함께 적는 것을 원칙으로 합니다.
          </p>
        </section>
      ) : null}
      </details>

      </div>

      <section aria-label="새 소식">
        <div className="feedHead">
          <h2>새 소식</h2>
          <span>총 {feed.items.length}건 중 {Math.min(shown, visible.length)}건 표시 · 최신순</span>
        </div>

        <nav className="tabs" aria-label="출처별 보기">
          {Object.keys(SOURCE_LABEL).map((key) => (
            <button
              key={key}
              className={tab === key ? "active" : ""}
              onClick={() => { setTab(key); setShown(20); }}
              type="button"
            >
              {SOURCE_LABEL[key]} {counts[key] ?? 0}
            </button>
          ))}
        </nav>

        <nav className="tabs small" aria-label="관점별 보기">
          {PERSPECTIVES.map((name) => (
            <button
              key={name}
              data-p={name}
              className={perspective === name ? "active" : ""}
              onClick={() => { setPerspective(name); setShown(20); }}
              type="button"
            >
              {name}{" "}
              {name === "전체"
                ? feed.items.length
                : feed.items.filter((i) => i.perspective === name).length}
            </button>
          ))}
        </nav>

        {visible.length === 0 ? (
          <p className="empty">이 분류에 아직 올라온 소식이 없습니다.</p>
        ) : (
          <div className="items">
            {visible.slice(0, shown).map((item) => (
              <article className={`item p-${item.perspective}`} key={item.id}>
                <div className="meta">
                  <span
                    className="source"
                    style={{
                      color: SOURCE_STYLE[item.source_type]?.color,
                      background: SOURCE_STYLE[item.source_type]?.bg,
                    }}
                  >
                    {SOURCE_LABEL[item.source_type]} · {item.source_name}
                  </span>
                  <time>{fmtTime(item.time)}</time>
                  <span className={`perspective p-${item.perspective}`}>{item.perspective}</span>
                  {!item.verified ? <span className="unverified">미확인</span> : null}
                </div>
                <h3>
                  <a href={item.url} target="_blank" rel="noreferrer">
                    {item.title}
                  </a>
                </h3>
                <p>{item.summary}</p>
              </article>
            ))}
          </div>
        )}
        {visible.length > shown ? (
          <button
            className="moreBtn"
            type="button"
            onClick={() => setShown((n) => n + 20)}
          >
            소식 더보기 ({visible.length - shown}건 더)
          </button>
        ) : shown > 20 ? (
          <button
            className="moreBtn"
            type="button"
            onClick={() => setShown(20)}
          >
            접기
          </button>
        ) : null}
      </section>


      <footer>
        2026년 12월 22일 자정까지 1시간 간격, 12월 23일 08:00부터
        15분 간격으로 새 소식을 확인합니다. 이 페이지는 1분마다 새 데이터를 자동으로 불러옵니다.
        <br />
        제작: Muse — 공개된 소식을 모아 정리하는 AI 도우미 · <a href="/about">만든 방법</a>
      </footer>
    </main>
  );
}
