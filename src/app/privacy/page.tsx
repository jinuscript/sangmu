import { pageMetadata } from "@/app/_lib/pageMetadata";
import s from "./PrivacyPage.module.css";

export const metadata = pageMetadata({
  title: "개인정보처리방침 | 법률사무소 상무",
  description:
    "법률사무소 상무의 개인정보 처리 목적, 처리 항목, 보유 기간, 처리 위탁 및 정보주체의 권리 행사 방법을 안내합니다.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <main>
      <div className={s.banner}>
        <div className={s.overlay}>
          <h2 className={s.title}>개인정보처리방침</h2>
        </div>
      </div>

      <div className={s.container}>
        <p className={s.intro}>
          법률사무소 상무(이하 &lsquo;사무소&rsquo;)는 「개인정보 보호법」에
          따라 정보주체의 개인정보를 보호하고 이와 관련한 고충을 신속하고
          원활하게 처리할 수 있도록 다음과 같이 개인정보처리방침을
          수립·공개합니다.
        </p>

        <section className={s.section}>
          <h3 className={s.heading}>1. 개인정보의 처리 목적</h3>
          <p>
            사무소는 홈페이지의 온라인 상담 신청을 통해 받은 개인정보를 법률
            상담 신청 접수, 상담 진행을 위한 연락 및 상담 내용 확인 목적으로만
            처리합니다. 처리 목적이 변경되는 경우에는 「개인정보 보호법」
            제18조에 따라 별도의 동의를 받는 등 필요한 조치를 이행합니다.
          </p>
        </section>

        <section className={s.section}>
          <h3 className={s.heading}>
            2. 처리하는 개인정보의 항목 및 수집 방법
          </h3>
          <ul className={s.list}>
            <li>필수 항목: 이름, 연락처, 상담 분야, 상담 내용</li>
            <li>선택 항목: 이메일, 연락 가능 시간</li>
            <li>
              수집 방법: 홈페이지 온라인 상담 신청서에 정보주체가 직접 입력
            </li>
          </ul>
          <p>
            상담 내용에는 정보주체가 직접 작성한 사건 관련 정보가 포함될 수
            있습니다. 상담에 꼭 필요하지 않은 민감한 정보(건강, 범죄경력 등)는
            가급적 기재하지 않도록 권장하며, 필요한 경우 상담 과정에서
            확인합니다.
          </p>
        </section>

        <section className={s.section}>
          <h3 className={s.heading}>3. 개인정보의 보유 및 이용 기간</h3>
          <p>
            상담 신청으로 수집한 개인정보는 상담 종료 후 1년간 보유하며, 기간이
            지나면 지체 없이 파기합니다. 다만 상담이 사건 수임으로 이어진 경우
            또는 관계 법령에 따라 보존할 필요가 있는 경우에는 해당 기간 동안
            보존합니다.
          </p>
        </section>

        <section className={s.section}>
          <h3 className={s.heading}>4. 개인정보의 파기 절차 및 방법</h3>
          <ul className={s.list}>
            <li>
              파기 절차: 보유 기간이 지나거나 처리 목적이 달성된 개인정보는 지체
              없이 파기합니다.
            </li>
            <li>
              파기 방법: 전자적 파일 형태의 정보는 복구할 수 없는 방법으로
              삭제하고, 종이에 출력된 정보는 분쇄하거나 소각합니다.
            </li>
          </ul>
        </section>

        <section className={s.section}>
          <h3 className={s.heading}>5. 개인정보의 제3자 제공</h3>
          <p>
            사무소는 정보주체의 개인정보를 제1항의 처리 목적 범위에서만
            처리하며, 정보주체의 동의가 있거나 법률에 특별한 규정이 있는 경우를
            제외하고는 제3자에게 제공하지 않습니다.
          </p>
        </section>

        <section className={s.section}>
          <h3 className={s.heading}>6. 개인정보 처리의 위탁 및 국외 이전</h3>
          <p>
            사무소는 원활한 상담 접수를 위해 다음과 같이 개인정보 처리 업무를
            위탁하고 있으며, 수탁자의 서버가 국외에 있어 개인정보가 국외로
            이전됩니다.
          </p>
          <div className={s.tableWrap}>
            <table className={s.table}>
              <thead>
                <tr>
                  <th>수탁자 (국가)</th>
                  <th>위탁 업무</th>
                  <th>이전 항목</th>
                  <th>이전 시기 및 방법</th>
                  <th>보유 기간</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    Plus Five Five, Inc. (Resend, 미국)
                    <br />
                    support@resend.com
                  </td>
                  <td>상담 신청 내용을 사무소 이메일로 전달</td>
                  <td>상담 신청서에 입력한 전체 항목</td>
                  <td>상담 신청 시 네트워크를 통해 전송</td>
                  <td>위탁 목적 달성 시까지</td>
                </tr>
                <tr>
                  <td>
                    Vercel Inc. (미국)
                    <br />
                    privacy@vercel.com
                  </td>
                  <td>홈페이지 운영(호스팅) 및 신청서 전송 처리</td>
                  <td>상담 신청서에 입력한 전체 항목, 접속 기록</td>
                  <td>홈페이지 이용 및 상담 신청 시 네트워크를 통해 전송</td>
                  <td>위탁 목적 달성 시까지</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            정보주체는 개인정보의 국외 이전을 거부할 수 있습니다. 이 경우 온라인
            상담 신청은 이용할 수 없으며, 전화(062-222-8825) 또는 방문 상담을
            이용하실 수 있습니다.
          </p>
        </section>

        <section className={s.section}>
          <h3 className={s.heading}>7. 정보주체의 권리·의무 및 행사 방법</h3>
          <p>
            정보주체는 사무소에 대해 언제든지 개인정보 열람, 정정·삭제, 처리정지
            및 동의 철회를 요구할 수 있습니다. 권리 행사는 아래 개인정보
            보호책임자에게 전화 또는 이메일로 하실 수 있으며, 사무소는 지체 없이
            조치합니다. 다만 법령에서 보존을 요구하는 경우 등에는 요구가 제한될
            수 있습니다.
          </p>
        </section>

        <section className={s.section}>
          <h3 className={s.heading}>8. 개인정보의 안전성 확보조치</h3>
          <ul className={s.list}>
            <li>홈페이지와 신청서 전송 구간 전체에 암호화 통신(HTTPS) 적용</li>
            <li>
              상담 신청 내용은 별도 데이터베이스에 저장하지 않고 이메일로만 전달
            </li>
            <li>상담 정보에 접근할 수 있는 인원을 대표변호사로 최소화</li>
          </ul>
        </section>

        <section className={s.section}>
          <h3 className={s.heading}>
            9. 개인정보 자동 수집 장치의 설치·운영 및 거부
          </h3>
          <p>
            사무소는 홈페이지 방문 통계를 위해 Vercel Web Analytics를
            사용합니다. 이 도구는 쿠키를 사용하지 않으며, 방문 페이지, 유입
            경로, 기기·브라우저 종류, 국가 등 개인을 식별할 수 없는 정보만
            집계합니다.
          </p>
        </section>

        <section className={s.section}>
          <h3 className={s.heading}>10. 개인정보 보호책임자</h3>
          <ul className={s.list}>
            <li>성명: 송지현 (대표변호사)</li>
            <li>전화: 062-222-8825</li>
            <li>이메일: 8825song@naver.com</li>
          </ul>
        </section>

        <section className={s.section}>
          <h3 className={s.heading}>11. 권익침해 구제 방법</h3>
          <p>
            개인정보 침해에 대한 신고나 상담이 필요한 경우 아래 기관에 문의하실
            수 있습니다.
          </p>
          <ul className={s.list}>
            <li>
              개인정보분쟁조정위원회: (국번 없이) 1833-6972 (www.kopico.go.kr)
            </li>
            <li>개인정보침해신고센터: (국번 없이) 118 (privacy.kisa.or.kr)</li>
            <li>대검찰청: (국번 없이) 1301 (www.spo.go.kr)</li>
            <li>경찰청: (국번 없이) 182 (ecrm.police.go.kr)</li>
          </ul>
        </section>

        <section className={s.section}>
          <h3 className={s.heading}>12. 개인정보처리방침의 변경</h3>
          <p>
            이 개인정보처리방침은 2026년 12월 1일부터 적용됩니다. 내용이
            변경되는 경우 홈페이지를 통해 공지합니다.
          </p>
        </section>

        <p className={s.effective}>시행일: 2026년 12월 1일</p>
      </div>
    </main>
  );
}
