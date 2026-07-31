import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://mintarena.example.com"),
  title: {
    default: "민트아레나 - 라이브스코어와 커뮤니티 포털",
    template: "%s | 민트아레나"
  },
  description:
    "스포츠 라이브스코어, 분석글, 무료 미니게임 분석, 바카라 패턴 분석, 슬롯 무료체험과 커뮤니티를 한 화면에서 제공하는 다크 테마 포털입니다.",
  keywords: ["라이브스코어", "스포츠분석", "바카라패턴", "슬롯무료체험", "커뮤니티", "포인트리워드"],
  openGraph: {
    title: "민트아레나",
    description: "무료 분석 콘텐츠와 커뮤니티 리워드를 제공하는 종합 포털",
    type: "website",
    locale: "ko_KR",
    url: "/"
  },
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": "/rss.xml",
      "application/atom+xml": "/atom.xml"
    }
  },
  robots: {
    index: true,
    follow: true
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050706"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
