// 검색엔진용 법률사무소 구조화 데이터 (schema.org LegalService)
import { SITE_NAME, SITE_URL } from "@/app/_lib/pageMetadata";

const data = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  "@id": `${SITE_URL}/#legalservice`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/icon.svg`,
  image: `${SITE_URL}/og-image.png`,
  description:
    "광주 동구 광주지방변호사회관에 있는 법률사무소 상무입니다. 송지현 대표변호사가 가사·민사·형사 사건을 상담부터 판결까지 직접 진행합니다.",
  telephone: "+82-62-222-8825",
  faxNumber: "+82-62-222-8825",
  email: "8825song@naver.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "동명로 101-1 광주지방변호사회관 302호",
    addressLocality: "동구",
    addressRegion: "광주광역시",
    addressCountry: "KR",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
  ],
  areaServed: { "@type": "City", name: "광주광역시" },
  hasMap: "https://naver.me/Fw7bpa5p",
  sameAs: ["https://blog.naver.com/dkrltktma263"],
  founder: {
    "@type": "Person",
    name: "송지현",
    jobTitle: "대표변호사",
  },
  knowsAbout: [
    "가사 사건",
    "이혼",
    "재산분할",
    "양육권",
    "민사 사건",
    "손해배상",
    "형사 사건",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "업무 분야",
    itemListElement: [
      { name: "가사", path: "/practice-areas/family-law" },
      { name: "민사", path: "/practice-areas/civil-law" },
      { name: "형사", path: "/practice-areas/criminal-law" },
    ].map(({ name, path }) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: `${name} 사건 법률 상담`,
        url: `${SITE_URL}${path}`,
      },
    })),
  },
};

export default function LegalServiceJsonLd() {
  return (
    <script
      type="application/ld+json"
      // '<'를 이스케이프해 스크립트 태그가 조기 종료되지 않게 한다
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
