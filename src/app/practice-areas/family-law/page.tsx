import { PracticeAreasCard } from "@/app/practice-areas/_components";
import FAMILY_LAW_DATA from "@/app/practice-areas/_datas/family-law-data.json";
import s from "./PracticeAreasPage.module.css";
import { pageMetadata } from "@/app/_lib/pageMetadata";

export const metadata = pageMetadata({
  title:
    "이혼·가사 사건 상담 (재산분할·양육권) | 이혼·가사법 전문 변호사 송지현",
  description:
    "대한변호사협회 등록 이혼·가사법 전문 송지현 변호사가 이혼, 위자료, 재산분할, 양육권·양육비, 사실혼 해소까지 상담부터 소송까지 직접 진행합니다.",
  path: "/practice-areas/family-law",
});

export default async function PracticeAreasPage() {
  return (
    <main>
      {/* 상단 배너 */}
      <div className={s.banner}>
        <div className={s.overlay}>
          <h1 className={s.title}>가사</h1>
        </div>
      </div>

      {FAMILY_LAW_DATA.map((item, index) => {
        const { title, content } = item;

        const isEven = index % 2 === 0;

        return (
          <PracticeAreasCard
            key={index}
            type={isEven ? "white" : "gray"}
            title={title}
            content={content}
          />
        );
      })}
    </main>
  );
}
