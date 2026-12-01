import { PracticeAreasCard } from "@/app/practice-areas/_components";
import CIVIL_LAW_DATA from "@/app/practice-areas/_datas/civil-law-data.json";
import s from "./PracticeAreasPage.module.css";
import { pageMetadata } from "@/app/_lib/pageMetadata";

export const metadata = pageMetadata({
  title: "민사 사건 상담 (대여금·손해배상·공유물분할) | 송지현 변호사",
  description:
    "대여금·물품대금 청구, 공유물분할, 손해배상, 직장 내 괴롭힘 분쟁까지 광주 법률사무소 상무 송지현 변호사가 상담부터 소송까지 직접 진행합니다.",
  path: "/practice-areas/civil-law",
});

export default async function PracticeAreasPage() {
  return (
    <main>
      {/* 상단 배너 */}
      <div className={s.banner}>
        <div className={s.overlay}>
          <h1 className={s.title}>민사</h1>
        </div>
      </div>

      {CIVIL_LAW_DATA.map((item, index) => {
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
