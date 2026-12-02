import {
  HeroSection,
  IntroSection,
  ServiceSection,
  LocationSection,
  StrengthSection,
} from "@/app/(home)/_sections";
import s from "./HomePage.module.css";
import { pageMetadata } from "@/app/_lib/pageMetadata";
import { LegalServiceJsonLd } from "@/app/(home)/_components";

export const metadata = pageMetadata({
  title: "광주 이혼·가사법 전문 변호사 송지현 | 법률사무소 상무",
  description:
    "대한변호사협회 등록 이혼·가사법 전문 송지현 변호사입니다. 가사·민사·형사 사건을 상담부터 판결까지 직접 진행하며, 신속하고 믿을 수 있는 법률 상담을 제공합니다.",
  path: "/",
});

export default function HomePage() {
  return (
    <main className={s.HomePage}>
      <LegalServiceJsonLd />

      {/* 1. 히어로 섹션 */}
      <HeroSection />

      {/* 2. 특징 섹션 */}
      <StrengthSection />

      {/* 3. 소개 섹션 */}
      <IntroSection />

      {/* 4. 서비스 섹션 */}
      <ServiceSection />

      {/* 5. 위치 섹션 */}
      <LocationSection />
    </main>
  );
}
