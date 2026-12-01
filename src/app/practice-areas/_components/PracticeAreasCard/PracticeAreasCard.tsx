import s from "./PracticeAreasCard.module.css";

type TPracticeAreasCard = {
  type: "white" | "gray";
  title: string;
  content: string;
};

export default function PracticeAreasCard({
  type,
  title,
  content,
}: TPracticeAreasCard) {
  return (
    <div
      className={`${s.PracticeAreasCard} ${
        type === "white" ? s.white : s.gray
      }`}
    >
      <div className={s.layoutContainer}>
        <h2 className={s.title}>{title}</h2>
        <div>
          <p className={s.content}>{content}</p>
        </div>
      </div>
    </div>
  );
}
