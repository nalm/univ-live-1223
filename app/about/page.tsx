import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Muse로 이 페이지 만든 방법 | 12·23 대학생 라이브",
  description:
    "새 소식이 계속 쌓이는 페이지를 Muse와 어떻게 만들었는지, 누구나 따라 할 수 있게 쉬운 말로 설명합니다. 제작: Muse",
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
            <h1>Muse로 이 페이지 만든 방법</h1>
            <p>
              이 페이지는 <strong>Muse</strong>가 만들었습니다. 어려운 기술을
              몰라도 괜찮습니다. Muse에게 말로 부탁하면 같은 일을 할 수
              있습니다. 실제로 거친 과정을 쉬운 말로 적어 둡니다.{" "}
              <a href="https://muse.ai" target="_blank" rel="noreferrer">
                Muse 알아보기
              </a>
            </p>
          </div>
        </div>
      </header>

      <section className="step">
        <h2>
          <span>1</span>먼저 물어보고 계획을 정합니다
        </h2>
        <p>
          바로 만들지 않았습니다. 먼저 Muse가 질문하게 했습니다. 누가 볼 수
          있게 할지, 어떤 소식을 모을지, 반대 의견도 실을지, 화면은 어떻게
          나눌지를 하나씩 물었고, 고른 답이 그대로 규칙이 됐습니다.
        </p>
        <pre>
          <code>{`새 소식이 계속 쌓이는 페이지를 만들고 싶어.
나를 인터뷰해서 계획부터 세워 보자.

[행사 일정과 살펴볼 곳, 찾을 말을 여기에 붙여 넣기]`}</code>
        </pre>
        <p>
          일정과 살펴볼 곳, 찾을 말을 처음에 알려 주는 것이 중요합니다.
          나머지는 Muse가 물어봅니다.
        </p>
      </section>

      <section className="step">
        <h2>
          <span>2</span>지금까지 나온 소식을 먼저 모읍니다
        </h2>
        <p>
          빈 화면으로 시작하지 않도록, 그때까지 나온 소식을 먼저 모았습니다.
          누구나 볼 수 있는 기사와 글만 살펴봤고, 로그인이 필요한 곳은
          억지로 들여다보지 않고 「확인할 수 없다」고 적어 두었습니다.
          찬성하는 쪽 소식만 모으지 않고, 반대하는 쪽과 서로 다투는 내용도
          함께 실었습니다.
        </p>
        <ul>
          <li>소식마다 어디서 봤는지와 시각을 적고, 원문을 볼 수 있게 했습니다.</li>
          <li>짧게 줄인 내용만 보여 주고, 글쓴이 이름은 적지 않았습니다.</li>
          <li>확실하지 않은 내용은 「미확인」이라고 표시했습니다.</li>
          <li>사람 수 같은 숫자는 누가 센 것인지 함께 적었습니다.</li>
        </ul>
      </section>

      <section className="step">
        <h2>
          <span>3</span>페이지를 만들고 주소를 받습니다
        </h2>
        <p>
          Muse가 페이지를 만들고, 누구나 들어갈 수 있는 주소를 마련했습니다.
          새 소식이 중심에 오고, 일정처럼 가끔 보는 내용은 접어 두어 눌러야
          펼쳐지게 했습니다. 화면 맨 위에는 마지막으로 바뀐 시각과 다음에
          바뀔 시각을 적었습니다.
        </p>
        <pre>
          <code>{`누구나 볼 수 있는 페이지로 만들어 줘.
새 소식이 중심에 오게 하고, 일정은 접어 둬.
다 만들면 주소에서 실제로 열리는지 확인해 줘.`}</code>
        </pre>
        <p>
          중간에 확인을 묻는 화면이 뜨면, 내용을 보고 눌러 주기만 하면 됩니다.
        </p>
      </section>

      <section className="step">
        <h2>
          <span>4</span>정해진 때에 새 소식을 더하게 합니다
        </h2>
        <p>
          Muse에게 시간을 정해 맡기면, 그때마다 새 소식을 찾아 페이지에
          더합니다. 이미 실린 소식은 다시 싣지 않습니다.
        </p>
        <ul>
          <li>전날 저녁부터 자정까지는 1시간마다 살펴봅니다.</li>
          <li>당일 아침 8시부터는 15분마다 살펴봅니다.</li>
          <li>행사가 끝나면 하루를 정리한 글을 올리고 멈춥니다.</li>
          <li>중요한 변화나 문제가 있을 때만 알려 달라고 했습니다.</li>
        </ul>
        <pre>
          <code>{`오늘 자정까지는 1시간마다, 내일 아침 8시부터는
15분마다 새 소식을 모아 페이지에 올려 줘.
끝나면 하루를 정리하고 멈춰 줘.
중요한 변화나 문제가 있을 때만 나에게 알려 줘.`}</code>
        </pre>
      </section>

      <section className="step">
        <h2>
          <span>5</span>보면서 고칩니다
        </h2>
        <p>
          만든 뒤에도 짧게 말하면 고쳐 줍니다. 「새 소식 중심으로 해 줘」,
          「색은 많이 쓰지 마」, 「제작이 Muse인 것을 캐릭터와 함께 크게
          적어 줘」처럼요. 고칠 때마다 Muse가 바꾸고, 주소에서 실제로
          바뀌었는지 확인한 뒤 알려 줍니다.
        </p>
      </section>

      <section className="step">
        <h2>
          <span>6</span>따라 할 때 조심할 점
        </h2>
        <ul>
          <li>로그인이 필요한 곳은 억지로 보려 하지 말고, 볼 수 없다고 적으세요.</li>
          <li>확실하지 않은 소식은 확실하지 않다고 표시하세요.</li>
          <li>숫자는 누가 센 것인지 함께 적어야 오해가 없습니다.</li>
          <li>언제 멈출지 정해 두면, 끝난 뒤에도 기록으로 남습니다.</li>
        </ul>
        <p>
          이 방법은 집회뿐 아니라 선거, 경기, 재난 상황, 동네 행사처럼
          하루 동안 소식이 쌓이는 어떤 일에도 쓸 수 있습니다.
        </p>
      </section>

      <footer>
        제작: Muse — 공개된 소식을 모아 정리하는 AI 도우미
        <br />
        <a href="/">라이브 페이지로 돌아가기</a>
      </footer>
    </main>
  );
}
