import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Provider as JotaiProvider } from "jotai";
import { Footer, Navigation, SideMenu } from "@/components";
import { SITE_NAME, SITE_URL } from "./_lib/pageMetadata";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  keywords: [
    "이혼 변호사",
    "광주 변호사",
    "가사사건",
    "형사사건",
    "민사사건",
    "법률상담",
    "상속 변호사",
    "친권 분쟁",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko-KR">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css"
        />
      </head>
      <body>
        <JotaiProvider>
          <Navigation />
          {children}
          <Footer />
          <SideMenu />
        </JotaiProvider>
        <Analytics />
      </body>
    </html>
  );
}
