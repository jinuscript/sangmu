import { PracticeAreasCard } from "@/app/practice-areas/_components";
import CRIMINAL_LAW_DATA from "@/app/practice-areas/_datas/criminal-law-data.json";
import s from "./PracticeAreasPage.module.css";
import { pageMetadata } from "@/app/_lib/pageMetadata";

export const metadata = pageMetadata({
  title: "형사 사건 상담 (강제추행·사기·명예훼손) | 송지현 변호사",
  description:
    "강제추행, 스토킹, 명예훼손, 사기, 특수폭행 사건의 고소와 변호를 광주 법률사무소 상무 송지현 변호사가 수사 단계부터 재판까지 직접 진행합니다.",
  path: "/practice-areas/criminal-law",
});

export default async function PracticeAreasPage() {
  return (
    <main>
      {/* 상단 배너 */}
      <div className={s.banner}>
        <div className={s.overlay}>
          <h2 className={s.title}>형사</h2>
        </div>
      </div>

      {CRIMINAL_LAW_DATA.map((item, index) => {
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
