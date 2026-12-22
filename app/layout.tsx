import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "12·23 대학생 시국선언·행진 라이브",
  description:
    "조희대 대법원장 탄핵소추 규탄 대학생 총궐기와 반대·공방까지, 공개 출처를 오늘은 1시간, 내일은 15분 간격으로 모아 정리합니다. 제작: Muse",
  authors: [{ name: "Muse" }],
  openGraph: {
    title: "12·23 대학생 시국선언·행진 라이브",
    description:
      "일정과 현재 상황, 언론·X·유튜브·커뮤니티·대학 커뮤니티·인스타그램/스레드 새 소식을 최신순으로 정리합니다.",
    type: "website",
    locale: "ko_KR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
