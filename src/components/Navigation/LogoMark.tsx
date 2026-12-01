// 법률사무소 상무 로고 마크: 정의의 저울 (색은 글자색을 따름)
export default function LogoMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <g
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M32 13V49" strokeWidth="3.2" />
        <path d="M13 19H51" strokeWidth="3.2" />
        <path
          d="M15 19L8.5 35M15 19L21.5 35M49 19L42.5 35M49 19L55.5 35"
          strokeWidth="1.8"
        />
      </g>
      <g fill="currentColor">
        <circle cx="32" cy="11" r="3" />
        <path d="M6.5 35H23.5C23 40 19.5 43 15 43S7 40 6.5 35Z" />
        <path d="M40.5 35H57.5C57 40 53.5 43 49 43S41 40 40.5 35Z" />
        <path d="M24 53C24 49.5 27.5 48 32 48S40 49.5 40 53Z" />
        <rect x="21" y="52.5" width="22" height="3" rx="1.2" />
      </g>
    </svg>
  );
}
