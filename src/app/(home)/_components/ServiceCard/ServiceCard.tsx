import Link from "next/link";
import s from "./ServiceCard.module.css";

type TServiceCard = {
  title: string;
  desc: string;
  href: string;
};

// 검색엔진이 따라갈 수 있도록 실제 링크(<a>)로 렌더링
export default function ServiceCard({ title, desc, href }: TServiceCard) {
  return (
    <Link className={s.ServiceCard} href={href}>
      <h3 className={s.title}>{title}</h3>
      <p className={s.desc}>{desc}</p>
    </Link>
  );
}
