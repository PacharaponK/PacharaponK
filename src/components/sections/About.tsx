"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef } from "react";
import EducationExperience from "@/components/sections/EducationExperience";
import Sticker from "@/components/ui/Sticker";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import MagneticButton from "@/components/ui/MagneticButton";
import { services, techStack } from "@/data/about";
import styles from "./About.module.css";

interface AboutProps {
  isLoaded: boolean;
}

export default function About({ isLoaded }: AboutProps) {
  const techGroupsRef = useRef<HTMLDivElement>(null);
  const learningLaneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const techGroups = techGroupsRef.current;
    if (!techGroups) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      for (const stroke of techGroups.querySelectorAll<HTMLElement>("[data-tech-stroke]")) {
        const accent = stroke.firstElementChild;
        gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: stroke, start: "top 72%", end: "+=80", scrub: true },
        })
          .to(stroke, { scaleX: 1, duration: 1 }, 0)
          .to(accent, { opacity: 1, duration: 0.25 }, 0)
          .to(accent, { opacity: 0, duration: 0.3 }, 0.7);
      }
    });
    media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const lane = learningLaneRef.current;
      const card = lane?.firstElementChild;
      if (!lane || !(card instanceof HTMLElement)) return;

      const travel = () => Math.max(0, lane.clientHeight - card.offsetHeight);
      gsap.timeline({
        scrollTrigger: {
          trigger: lane,
          start: "top 76%",
          end: "bottom 62%",
          scrub: true,
          invalidateOnRefresh: true,
        },
      })
        .to(card, { y: travel, duration: 1, ease: "none" }, 0)
        .fromTo(card, { "--learning-growth": () => travel() > 0 ? 0 : 1 }, {
          "--learning-growth": 1, duration: 1, ease: "power1.inOut",
        }, 0);
    });

    return () => media.revert();
  }, []);

  return (
    <section id="about" className="border-b border-black/5 bg-white relative">
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-screen">

        {/* Left Column: About Me */}
        <div className="lg:col-span-7 p-8 md:p-16 lg:p-12 xl:p-16 border-b lg:border-b-0 lg:border-r border-black/5 flex flex-col relative overflow-hidden">
          {isLoaded && (
            <Sticker type="sparkle" className="w-12 h-12 top-10 right-10 opacity-20" delay={0.5} />
          )}

          <div className="flex flex-col py-12 lg:py-0">
            <RevealOnScroll>
              <h2 className="text-sm font-mono text-gray-400 mb-8 flex items-center gap-3 uppercase tracking-widest">
                <span className="w-2 h-2 rounded-full bg-primary"></span>
                ( About Me )
              </h2>

              <div className="space-y-8 relative z-10">
                {/* Profile Section with Image */}
                <div className="flex flex-col gap-5">
                  {/* Profile Image + Name Row */}
                  <div className="flex items-center gap-6">
                    {/* Profile Image */}
                    <div className="relative flex-shrink-0">
                      <div className="w-28 h-28 md:w-32 md:h-32 xl:w-36 xl:h-36 rounded-2xl overflow-hidden border-2 border-black/5 shadow-lg bg-gray-100 relative">
                        <Image
                          src="/image/profile.png"
                          alt="Pacharapon Ketkaew"
                          fill
                          className="object-cover"
                          priority
                        />
                      </div>
                      {/* Decorative element */}
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 md:w-8 md:h-8 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold">
                        👋
                      </div>
                    </div>

                    {/* Name */}
                    <div className="flex flex-col">
                      <span className="font-heading font-bold text-primary text-2xl sm:text-3xl md:text-4xl tracking-tight">
                        Pacharapon Ketkaew
                      </span>
                      <span className="font-mono text-sm text-gray-600 mt-1">
                        aka &ldquo;Ball&rdquo;
                      </span>
                    </div>
                  </div>

                  {/* Introduction Text */}
                  <div className="font-thai text-base sm:text-lg md:text-xl lg:text-lg xl:text-xl leading-[1.5] font-light text-gray-800">
                    <p>
                      ผมเป็น Software Engineer ที่ชื่นชอบในการพัฒนาเว็บทั้ง <span className="font-serif italic text-black bg-blue-100 px-2">Frontend</span> และ <span className="font-serif italic text-black bg-purple-100 px-2">Backend</span> พร้อมทำตั้งแต่เขียนโค้ดไปจนถึง <span className="font-serif italic text-black bg-green-100 px-2">Deploy</span> และนำความรู้ต่างๆไม่ว่าจะเป็น <span className="font-serif italic text-black bg-yellow-100 px-2">AI</span> หรือ <span className="font-serif italic text-black bg-orange-100 px-2">IoT</span> มาปรับใช้
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-black/5">
                  <h3 className="mb-5 font-mono text-xs uppercase tracking-widest text-secondary">What I Do</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
                    {services.map((service, i) => (
                      <li key={i} className="flex items-center gap-3 group cursor-default">
                        <span className="flex items-center justify-center w-6 h-6 rounded-full border border-black/10 text-[10px] font-mono text-gray-400 group-hover:border-black group-hover:bg-black group-hover:text-white transition-all duration-300 flex-shrink-0">
                          {i + 1}
                        </span>
                        <span className="font-heading text-base md:text-lg text-gray-600 group-hover:text-primary group-hover:translate-x-1 transition-all duration-300">
                          {service}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </RevealOnScroll>

            <EducationExperience />

            <RevealOnScroll className="mt-8 pt-6 border-t border-black/5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </div>
                <span className="font-mono text-xs md:text-sm text-gray-500 uppercase tracking-wider">
                  Available for new opportunities
                </span>
              </div>
              {/* animated border wrapper */}
              <div className="relative inline-flex rounded-full p-[1.5px] overflow-hidden">
                {/* spinning conic gradient — visible only through the 1.5px gap */}
                <div
                  className="absolute inset-[-100%] animate-[spin_3s_linear_infinite]"
                  style={{ background: "conic-gradient(from 0deg, transparent 0%, #2563EB 45%, #7c3aed 55%, transparent 80%)" }}
                />
                <MagneticButton
                  as="a"
                  href="/files/Resume.pdf"
                  target="_blank"
                  className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-primary px-5 py-2.5 text-xs font-mono uppercase tracking-widest text-white hover:bg-accent transition-colors duration-300"
                >
                  {/* shimmer sweep */}
                  <span className="absolute inset-0 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 ease-in-out group-hover:translate-x-full" />
                  {/* sparkle icon */}
                  <svg className="relative z-10 h-3 w-3 opacity-50 transition-all duration-300 group-hover:opacity-100 group-hover:rotate-[20deg]" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
                  </svg>
                  <span className="relative z-10">Download Resume</span>
                  {/* download arrow */}
                  <svg
                    className="relative z-10 h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-px"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                </MagneticButton>
              </div>
            </RevealOnScroll>
          </div>
        </div>

        {/* Right Column: Tech Stack (Scrolling) */}
        <div className="lg:col-span-5 bg-[#FAFAFA] p-8 md:p-16 lg:p-20 relative lg:flex lg:flex-col">
          {/* Decorative Grid Background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:24px_24px]"></div>

          <div className="relative z-10 lg:flex lg:flex-1 lg:flex-col">
            <h3 id="tech-stack" className="scroll-mt-48 text-sm font-mono text-gray-400 mb-12 flex items-center gap-3 uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-gray-400"></span>
              ( Tech Stack )
            </h3>

            <div ref={techGroupsRef} className="space-y-12">
              {techStack.map((group) => (
                <div key={group.category}>
                  <h4 className="font-mono text-[10px] text-gray-400 mb-6 uppercase tracking-widest flex items-center gap-4">
                    {group.category}
                    <span aria-hidden="true" className="relative h-0.5 flex-1 overflow-hidden rounded-full bg-neutral-200">
                      <span data-tech-stroke className="absolute inset-0 origin-left bg-neutral-400 [transform:scaleX(0)]">
                        <span className="absolute inset-y-0 right-0 w-8 bg-linear-to-r from-transparent to-accent opacity-0" />
                      </span>
                    </span>
                  </h4>
                  <div className="flex flex-wrap gap-3">
                    {group.items.map((tech, i) => (
                      <span
                        key={i}
                        className="px-4 py-2 bg-white border border-black/5 shadow-sm rounded-lg text-xs md:text-sm font-mono text-gray-600 hover:border-black/30 hover:text-black hover:shadow-md hover:-translate-y-1 transition-all duration-300 cursor-default select-none"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div ref={learningLaneRef} className="mt-8 lg:mt-10 lg:flex-1">
              <div className="relative rounded-2xl border border-black/5 bg-white p-6 pr-16 shadow-sm sm:pr-24 lg:shadow-md">
                <p className="mb-2 font-mono text-xs uppercase text-secondary">Currently Learning</p>
                <div className="flex items-center gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">SK</div>
                  <div>
                    <p className="text-sm font-bold">SKILL.md</p>
                    <p className="text-xs text-secondary">Advanced creative coding techniques</p>
                  </div>
                </div>
                <span aria-hidden="true">
                  <span className={styles.topGrass}>
                    {Array.from({ length: 24 }, (_, index) => (
                      <span key={index} className={styles.grassTuft}><span /></span>
                    ))}
                  </span>
                  <span className={styles.bottomPlants}>
                    <span className={styles.shoot} />
                    <span className={styles.shoot} />
                    <span className={styles.shoot} />
                    <span className={styles.shoot} />
                    <span className={styles.shoot} />
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
