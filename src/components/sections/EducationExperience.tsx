"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import styles from "./EducationExperience.module.css";

const entry = "relative flex items-start gap-3 sm:gap-4";
const stem = `${styles.stem} after:absolute after:top-6 after:left-6 after:w-px after:bg-neutral-300`;
const branch = `${styles.branch} pb-5 pl-6 last:pb-0 before:absolute before:top-0 before:bottom-0 before:left-0 before:w-px before:bg-neutral-300 last:before:bottom-auto last:before:h-6 after:absolute after:top-6 after:left-0 after:h-px after:w-6 after:bg-neutral-300 sm:pl-8 sm:after:w-8`;
const logo = `${styles.logo} relative z-10 size-12 shrink-0 rounded-lg border object-contain`;
const details = "grid min-w-0 flex-1 items-start gap-1 @md:grid-cols-[minmax(0,1fr)_min(38%,12rem)] @md:gap-x-4";
const name = "text-base font-semibold leading-snug text-primary";
const companyLink = "rounded-sm hover:text-accent focus-visible:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
const companyLinkIcon = "ml-1 inline-block size-3.5 align-baseline text-accent";
const dates = "text-xs leading-relaxed tabular-nums text-secondary @md:text-right [&_time]:whitespace-nowrap";

export default function EducationExperience() {
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = timelineRef.current;
    if (!section) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const nodes = Array.from(section.querySelectorAll<HTMLElement>("[data-education-node]"));
      const [school, university, ...experiences] = nodes;
      const trace = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: section, start: "top 76%", end: "bottom 52%", scrub: true },
      });

      const arrivals = [0.01];
      trace.to(school, { "--education-stem": 1, duration: 0.26 });
      arrivals.push(trace.duration());
      trace
        .to(university, { "--education-stem": 1, duration: 0.22 })
        .to(school, { "--education-settled": 1, duration: 0.18 }, "<")
        .to(university, { "--education-settled": 1, duration: 0.18 });

      for (const experience of experiences) {
        trace
          .to(experience, { "--education-arrival": 1, duration: 0.12 })
          .to(experience, { "--education-arm": 1, duration: 0.2 });
        arrivals.push(trace.duration());
        trace.to(experience, { "--education-departure": 1, "--education-settled": 1, duration: 0.17 });
      }

      let activeLogo: HTMLElement | undefined;
      function updateActiveLogo() {
        const time = trace.time();
        let index = arrivals.length - 1;
        while (index >= 0 && time < arrivals[index]) index--;

        const nextLogo = index >= 0 ? nodes[index] : undefined;
        if (nextLogo === activeLogo) return;

        activeLogo?.removeAttribute("data-education-active");
        nextLogo?.setAttribute("data-education-active", "");
        activeLogo = nextLogo;
      }

      trace.eventCallback("onUpdate", updateActiveLogo);
      updateActiveLogo();
      return () => activeLogo?.removeAttribute("data-education-active");
    });

    return () => media.revert();
  }, []);

  return (
    <div ref={timelineRef} id="education-experience" className="mt-8 scroll-mt-56 border-t border-black/5 pt-6">
      <h3 lang="en" className="mb-5 font-mono text-xs uppercase tracking-widest text-secondary">
        Education &amp; Experience
      </h3>
      <ol role="list" className="@container font-thai text-sm leading-relaxed text-secondary">
        <li data-education-node className={`${entry} ${stem} pb-5 after:-bottom-6`}>
          <Image src="/image/affiliations/suratpittaya.webp" alt="" width={144} height={128} sizes="48px" className={`${logo} border-black/10 bg-white p-1`} />
          <div className={details}>
            <div className="space-y-0.5">
              <p className={name}>โรงเรียนสุราษฎร์พิทยา</p>
              <p>มัธยมศึกษาตอนปลาย แผนการเรียนวิทย์–คณิต</p>
            </div>
            <p className={dates}>จบปี <time dateTime="2023">2023</time></p>
          </div>
        </li>

        <li>
          <div data-education-node className={`${entry} ${stem} pb-5 after:bottom-0`}>
            <Image src="/image/affiliations/psu.webp" alt="" width={144} height={55} sizes="48px" className={`${logo} border-neutral-300 bg-white p-1`} />
            <div className={details}>
              <div className="space-y-0.5">
                <p className="text-lg font-bold leading-snug text-primary">มหาวิทยาลัยสงขลานครินทร์</p>
                <p>คณะวิศวกรรมศาสตร์ สาขาวิศวกรรมคอมพิวเตอร์</p>
                <p>เกรดเฉลี่ยสะสม <strong className="font-semibold tabular-nums text-primary">3.93</strong></p>
              </div>
              <p className={dates}>
                <time dateTime="2023-06">มิ.ย. 2023</time> – คาดว่าจะจบ <time dateTime="2027-03">มี.ค. 2027</time>
              </p>
            </div>
          </div>

          <ol role="list" aria-label="ประสบการณ์ระหว่างเรียนที่ ม.อ." className="ml-6">
            <li data-education-node className={`${entry} ${branch}`}>
              <Image src="/image/affiliations/pupa.webp" alt="" width={140} height={140} sizes="48px" className={`${logo} border-black/10 bg-black`} />
              <div className={details}>
                <div className="space-y-0.5">
                  <p lang="en" className={`${name} font-heading`}>PUPA</p>
                  <p lang="en">Software Engineer</p>
                </div>
                <p className={dates}>ปี 1 เทอม 2 จนถึงก่อนเริ่มสหกิจศึกษา</p>
              </div>
            </li>

            <li data-education-node className={`${entry} ${branch}`}>
              <Image src="/image/affiliations/bonmek.webp" alt="" width={144} height={144} sizes="48px" className={`${logo} border-black/10 bg-white p-1`} />
              <div className={details}>
                <div className="space-y-0.5">
                  <p lang="en" className={`${name} font-heading`}>
                    <a href="https://bonmek.com/" target="_blank" rel="noopener noreferrer" className={companyLink}>
                      Bonmek<ArrowUpRight aria-hidden="true" className={companyLinkIcon} />
                    </a>
                  </p>
                  <p lang="en">Fullstack Developer</p>
                </div>
                <p className={dates}>
                  กลาง <time dateTime="2025-04">เม.ย.</time> – กลาง <time dateTime="2025-05">พ.ค. 2025</time>
                </p>
              </div>
            </li>

            <li data-education-node className={`${entry} ${branch}`}>
              <Image src="/image/affiliations/sony.webp" alt="" width={144} height={25} sizes="48px" className={`${logo} border-black/10 bg-black p-1`} />
              <div className={details}>
                <div className="space-y-0.5">
                  <p lang="en" className={`${name} font-heading`}>
                    <a href="https://www.sonydevicetechnology.co.th/" target="_blank" rel="noopener noreferrer" className={companyLink}>
                      Sony Device Technology<ArrowUpRight aria-hidden="true" className={companyLinkIcon} />
                    </a>
                  </p>
                  <p><span lang="en">Fullstack Developer</span> · สหกิจศึกษา 4&nbsp;เดือน</p>
                </div>
                <p className={dates}>
                  <time dateTime="2026-11-16">16 พ.ย. 2026</time> – <time dateTime="2027-03-19">19 มี.ค. 2027</time>{" "}
                  <span className="whitespace-nowrap">(กำหนดสิ้นสุด)</span>
                </p>
              </div>
            </li>
          </ol>
        </li>
      </ol>
    </div>
  );
}
