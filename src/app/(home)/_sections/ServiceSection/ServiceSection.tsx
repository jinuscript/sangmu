"use client";

import { useServiceTypeAtom } from "@/app/(home)/_atoms";
import { ServiceCard, ServiceNavigation } from "@/app/(home)/_components";
import SERVICE from "@/app/(home)/_data/SERVICE.json";
import s from "./ServiceSection.module.css";

const PRACTICE_AREA_PATH = {
  가사: "/practice-areas/family-law",
  민사: "/practice-areas/civil-law",
  형사: "/practice-areas/criminal-law",
} as const;

export default function ServiceSection() {
  const [service] = useServiceTypeAtom();

  return (
    <section className={s.ServiceSection} id="2">
      <div className={s.layoutContainer}>
        <h2 className={s.title}>업무 분야</h2>

        <div className={s.ServiceNavigationContainer}>
          <ServiceNavigation />
        </div>

        <div className={s.ServiceCardContainer}>
          {SERVICE[service].map((s, i) => {
            const { title, desc } = s;
            return (
              <ServiceCard
                key={i}
                title={title}
                desc={desc}
                href={PRACTICE_AREA_PATH[service]}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
