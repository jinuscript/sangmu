// 페이지별 SEO 메타데이터(title, description, canonical, 공유 미리보기)를 한 곳에서 만든다
import type { Metadata } from "next";

// 한글 도메인(송지현변호사.kr)의 퓨니코드 표기. canonical·사이트맵 주소를 이 표기로 통일한다.
export const SITE_URL = "https://www.xn--6l3bu5e7uav1vu2p7ia.kr";
export const SITE_NAME = "법률사무소 상무";

const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "법률사무소 상무 - 대표변호사 송지현",
};

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "ko_KR",
      type: "website",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
