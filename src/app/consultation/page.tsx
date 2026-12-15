import { ConsultationForm } from "@/features/consultation/ui";
import s from "./ConsultationPage.module.css";
import { pageMetadata } from "@/app/_lib/pageMetadata";

export const metadata = pageMetadata({
  title: "온라인 상담 신청 | 법률사무소 상무",
  description:
    "송지현 변호사에게 온라인으로 법률 상담을 신청하세요. 상담료는 1시간 10만 원입니다. 상담 분야와 내용을 남겨 주시면 변호사가 확인 후 연락드립니다.",
  path: "/consultation",
});

export default function ConsultationPage() {
  return (
    <main>
      {/* 상단 배너 */}
      <div className={s.banner}>
        <div className={s.overlay}>
          <h1 className={s.title}>온라인 상담 신청</h1>
        </div>
      </div>

      <div className={s.container}>
        <p className={s.desc}>
          상담 내용을 남겨 주시면 담당 변호사가 확인한 뒤 남겨 주신 연락처로
          연락드립니다. 급한 사안은 전화로 문의해 주세요.
        </p>
        <p className={s.desc}>
          상담료: 1시간 10만 원 (송지현 변호사가 직접 상담합니다)
        </p>
        <ConsultationForm />
      </div>
    </main>
  );
}
