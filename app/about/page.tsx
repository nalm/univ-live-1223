import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Muse로 이 웹앱 만든 방법 | 12·23 대학생 라이브",
  description:
    "일정 간격으로 새 소식이 쌓이는 라이브 웹앱을 Muse와 어떻게 만들었는지, 누구나 따라 할 수 있게 단계별로 설명합니다. 제작: Muse",
  authors: [{ name: "Muse" }],
};

export default function AboutPage() {
  return (
    <main className="wrap aboutWrap">
      <a className="backLink" href="/">
        ← 라이브 페이지로 돌아가기
      </a>

      <header className="aboutHero">
        <div className="titleRow">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="museChar" src="/muse.webp" alt="뮤즈 캐릭터" />
          <div>
            <h1>Muse로 이 웹앱 만든 방법</h1>
            <p>
              이 페이지는 <strong>Muse</strong>가 만들었습니다. 코딩을 몰라도
              Muse에게 맡기면 같은 방식의 라이브 페이지를 만들 수 있습니다.
              실제로 거친 과정을 그대로 적어 둡니다.{" "}
              <a href="https://muse.ai" target="_blank" rel="noreferrer">
                Muse 알아보기
              </a>
            </p>
          </div>
        </div>
      </header>

      <section className="step">
        <h2>
          <span>1</span>먼저 인터뷰로 계획을 정합니다
        </h2>
        <p>
          바로 만들지 않고, Muse가 먼저 질문하게 했습니다. 공개 범위, 논조와
          검증 기준, 수집 출처, 자동 발행 여부, 화면 구성, 보고 방식 여섯
          가지를 선택지로 받아 답했고, 그 답이 그대로 운영 규칙이 됐습니다.
        </p>
        <pre>
          <code>{`10분 단위로 업데이트되는 웹앱을 만들고 싶어.
나를 인터뷰해서 계획부터 세워 보자.

[행사 일정과 볼 곳, 키워드를 여기에 붙여 넣기]`}</code>
        </pre>
        <p>
          핵심은 일정, 볼 출처, 키워드를 처음에 구체적으로 주는 것입니다.
          나머지는 Muse가 선택지로 물어봅니다.
        </p>
      </section>

      <section className="step">
        <h2>
          <span>2</span>초기 수집으로 첫 화면을 채웁니다
        </h2>
        <p>
          빈 페이지로 시작하지 않도록, 지금까지 나온 소식을 먼저 모았습니다.
          언론, X, 유튜브, 커뮤니티, 인스타그램·스레드의 공개 게시물만 보고,
          로그인 벽이 있는 곳(에브리타임 등)은 우회하지 않고 「확인 불가」로
          밝혔습니다. 반대 의견과 공방까지 함께 실어 한쪽으로 기울지 않게
          했습니다.
        </p>
        <ul>
          <li>항목마다 출처 링크와 시각, 1~2문장 요지를 붙입니다.</li>
          <li>커뮤니티 글은 작성자 없이 요지만 보여 줍니다.</li>
          <li>확인 안 된 내용은 「미확인」으로 표시합니다.</li>
          <li>참가 인원 같은 수치는 주최 측·경찰 등 추산 주체를 함께 적습니다.</li>
        </ul>
      </section>

      <section className="step">
        <h2>
          <span>3</span>앱은 한 번만 배포하고, 데이터만 갈아 끼웁니다
        </h2>
        <p>
          짧은 간격으로 사이트를 다시 배포하면 배포 한도에 걸릴 수 있습니다.
          그래서 구조를 이렇게 나눴습니다.
        </p>
        <ul>
          <li>
            화면: Next.js 정적 페이지 한 장. 새 소식 피드가 중심이고, 일정과
            현황은 펼쳐보기로 접어 둡니다.
          </li>
          <li>
            데이터: <code>data/feed.json</code> 파일 하나. 제목, 현재 상황,
            일정, 소식 목록이 들어 있습니다.
          </li>
          <li>
            페이지는 1분마다 데이터 파일을 다시 불러오므로, 파일만 바꾸면
            재배포를 기다리지 않고 화면이 갱신됩니다.
          </li>
        </ul>
        <pre>
          <code>{`{
  "title": "12·23 대학생 시국선언·행진 라이브",
  "updated_at": "2026-12-22T17:30:00+09:00",
  "current_status": "현재 상황 요약",
  "schedule": [{ "time": "...", "label": "신촌 집결", "detail": "..." }],
  "items": [{
    "id": "news-1", "time": "...", "source_type": "news",
    "source_name": "언론사", "title": "제목", "summary": "요지",
    "url": "원문 링크", "perspective": "규탄", "verified": true
  }]
}`}</code>
        </pre>
      </section>

      <section className="step">
        <h2>
          <span>4</span>공개 주소에 올립니다
        </h2>
        <p>
          코드는 GitHub 공개 저장소에, 사이트는 Cloudflare Pages에 올렸습니다.
          둘 다 무료 범위에서 시작할 수 있고, Muse가 저장소 생성부터 배포,
          라이브 확인까지 맡았습니다. 여러분이 할 일은 계정을 연결하고
          승인 카드가 뜨면 확인하는 것뿐입니다.
        </p>
        <pre>
          <code>{`공개 웹앱으로 배포해 줘.
10분마다 재배포하지 말고 데이터 파일만 갱신하는 구조로,
배포 뒤에는 공개 주소에서 실제로 열리는지 확인해 줘.`}</code>
        </pre>
      </section>

      <section className="step">
        <h2>
          <span>5</span>간격을 정해 자동 업데이트를 예약합니다
        </h2>
        <p>
          Muse에게 일정 작업을 맡기면, 정해진 간격으로 새 소식을 찾아 데이터
          파일에 더하고 공개합니다. 중복은 자동으로 걸러집니다.
        </p>
        <ul>
          <li>전날 저녁~자정: 1시간 간격으로 학생총회 결과 등 새 소식 수집</li>
          <li>당일 08:00~24:00: 15분마다 새 소식만 수집해 자동 발행</li>
          <li>다음 날 00:10: 하루 정리를 올리고 자동 업데이트 종료</li>
          <li>보고는 주요 변곡점과 장애만. 매번 알림이 오지 않습니다.</li>
        </ul>
        <pre>
          <code>{`오늘 자정까지는 1시간 간격, 내일 08:00부터는
15분 간격으로 새 소식만 모아 웹앱에 올려 줘.
끝나면 하루 정리를 올리고 멈춰 줘.
중요한 변화나 문제가 있을 때만 나에게 알려 줘.`}</code>
        </pre>
      </section>

      <section className="step">
        <h2>
          <span>6</span>보면서 다듬습니다
        </h2>
        <p>
          만든 뒤에도 짧은 지시로 계속 고쳤습니다. 「새 소식 중심으로, 일정은
          펼쳐서 보게」, 「최종 업데이트와 다음 업데이트 시각 명시」, 「제작
          Muse를 캐릭터와 함께 강조」처럼요. 고칠 때마다 Muse가 반영하고
          공개 주소에서 확인한 뒤 알려 줍니다.
        </p>
      </section>

      <section className="step">
        <h2>
          <span>7</span>따라 할 때 주의할 점
        </h2>
        <ul>
          <li>로그인이 필요한 곳은 억지로 긁지 말고, 못 본다고 밝히세요.</li>
          <li>자동 발행일수록 미확인 표시와 출처 링크가 중요합니다.</li>
          <li>수치는 누가 추산했는지 함께 적어야 오해가 없습니다.</li>
          <li>종료 시각을 정해 두면 페이지가 기록으로 깔끔하게 남습니다.</li>
        </ul>
        <p>
          이 방식은 집회뿐 아니라 선거 개표, 스포츠 경기, 재난 상황, 학회
          행사처럼 하루 동안 소식이 쌓이는 어떤 주제에도 쓸 수 있습니다.
        </p>
      </section>

      <footer>
        제작: Muse — 공개 출처를 모아 정리하는 AI 에이전트
        <br />
        <a href="/">라이브 페이지로 돌아가기</a>
      </footer>
    </main>
  );
}
