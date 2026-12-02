import Link from "next/link";
import s from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={s.Footer}>
      <div className={s.layoutContainer}>
        <p className={`${s.p} ${s.foot1}`}>
          법률사무소 상무 (대표변호사 송지현)
        </p>
        <address className={s.address}>
          <p className={s.p}>대표: 송지현</p>
          <p className={s.p}>
            주소: 광주 동구 동명로 101-1 광주지방변호사회관 302호 법률사무소
            상무
          </p>
          <p className={s.p}>사업자등록번호: 408-18-55951</p>
          <p className={s.p}>TEL/FAX: 062-222-8825</p>
          <p className={s.p}>EMAIL: 8825song@naver.com</p>
        </address>

        <nav className={s.links} aria-label="업무 분야">
          <Link href="/practice-areas/family-law">가사</Link>
          <Link href="/practice-areas/civil-law">민사</Link>
          <Link href="/practice-areas/criminal-law">형사</Link>
          <Link href="/consultation">온라인 상담</Link>
        </nav>

        <Link className={s.privacy} href="/privacy">
          개인정보처리방침
        </Link>

        <p className={s.p}>
          Copyright © 법률사무소 상무 (대표변호사 송지현). All rights reserved.
        </p>
      </div>
    </footer>
  );
}
