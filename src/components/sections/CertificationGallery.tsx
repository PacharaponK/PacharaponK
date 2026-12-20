"use client";

import { useMemo, memo, useState, useCallback } from "react";
import AnimatedText from "@/components/ui/AnimatedText";
import Sticker from "@/components/ui/Sticker";
import MagneticButton from "@/components/ui/MagneticButton";
import { ArrowUpRight, ExternalLink, ChevronDown, ChevronUp, Loader2 } from "lucide-react";
import Image from "next/image";
import { categories, certifications } from "@/data/certifications";

// Assign visual "size" to each card in the grid for a bento layout feel
const BENTO_SIZES = [
  "col-span-2 row-span-2", // large
  "col-span-1 row-span-1", // small
  "col-span-1 row-span-1", // small
  "col-span-1 row-span-2", // tall
  "col-span-1 row-span-1", // small
  "col-span-2 row-span-1", // wide
  "col-span-1 row-span-1", // small
  "col-span-1 row-span-1", // small
  "col-span-1 row-span-2", // tall
  "col-span-2 row-span-1", // wide
  "col-span-1 row-span-1", // small
  "col-span-1 row-span-1", // small
  "col-span-2 row-span-1", // wide
  "col-span-1 row-span-1", // small
  "col-span-1 row-span-1", // small
];

const CertificationCard = memo(({
  cert,
  sizeClass,
  onImageClick,
  index,
}: {
  cert: typeof certifications[0];
  sizeClass: string;
  onImageClick?: (image: string) => void;
  index: number;
}) => {
  return (
    <div
      className={`${sizeClass} relative group overflow-hidden rounded-2xl bg-gray-100 cursor-pointer`}
      style={{ animationDelay: `${index * 60}ms` }}
    >
      {/* Image */}
      <Image
        src={cert.image}
        alt={cert.title}
        fill
        sizes={index < 2 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 768px) 33vw, 50vw"}
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        priority={index < 4}
      />

      {/* Gradient overlay — always visible at bottom for readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-85 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Category badge */}
      <div className="absolute top-3 left-3 z-10">
        <span className={`px-2.5 py-1 rounded-full text-[9px] font-bold text-white bg-gradient-to-r ${cert.color} shadow-md`}>
          {cert.category}
        </span>
      </div>

      {/* Top-right view icon */}
      <div className="absolute top-3 right-3 z-10 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
        <div className="w-7 h-7 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white">
          <ExternalLink size={12} />
        </div>
      </div>

      {/* Content — slides up on hover */}
      <div className="absolute bottom-0 left-0 right-0 z-10 p-4 translate-y-2 group-hover:translate-y-0 transition-transform duration-400 ease-out">
        <div className="flex items-center gap-1.5 mb-1">
          <cert.icon size={10} className="text-white/70" />
          <p className="text-white/70 text-[9px] font-mono uppercase tracking-widest truncate">
            {cert.issuer}
          </p>
        </div>
        <h3 className="text-white font-bold text-sm leading-tight line-clamp-2">
          {cert.title}
        </h3>
        <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
          <span className="text-white/60 text-[9px] font-mono">{cert.date}</span>
          <span className="text-white text-[9px] font-bold flex items-center gap-1">
            View <ArrowUpRight size={9} />
          </span>
        </div>
      </div>
      <button
        type="button"
        aria-label={`View ${cert.title}`}
        onClick={() => onImageClick?.(cert.image)}
        className="absolute inset-0 z-20 cursor-pointer rounded-2xl focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
      />
    </div>
  );
});

CertificationCard.displayName = "CertificationCard";

export default function CertificationGallery({
  onImageClick,
}: {
  onImageClick?: (image: string) => void;
}) {
  const INITIAL_COUNT = 7;
  const ITEMS_PER_PAGE = BENTO_SIZES.length;

  const [activeCategory, setActiveCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const [isLoading, setIsLoading] = useState(false);

  const filteredCertifications = useMemo(
    () =>
      certifications.filter(
        (cert) => activeCategory === "All" || cert.category === activeCategory
      ),
    [activeCategory]
  );

  const visibleCertifications = useMemo(
    () => filteredCertifications.slice(0, visibleCount),
    [filteredCertifications, visibleCount]
  );

  const hasMore = visibleCount < filteredCertifications.length;
  const canCollapse = visibleCount > INITIAL_COUNT;
  const remaining = filteredCertifications.length - visibleCount;

  const isPair = filteredCertifications.length === 2;

  const handleCategoryChange = useCallback((cat: string) => {
    if (cat === activeCategory) return;
    setActiveCategory(cat);
    setVisibleCount(INITIAL_COUNT);
  }, [activeCategory]);

  const handleShowMore = useCallback(() => {
    setIsLoading(true);
    setTimeout(() => {
      setVisibleCount((prev) => Math.min(prev + ITEMS_PER_PAGE, filteredCertifications.length));
      setIsLoading(false);
    }, 300);
  }, [filteredCertifications.length, ITEMS_PER_PAGE]);

  const handleShowLess = useCallback(() => {
    setVisibleCount(INITIAL_COUNT);
  }, []);

  const stickers = useMemo(
    () => (
      <>
        <Sticker type="star" className="hidden sm:block w-12 h-12 top-20 right-[10%] opacity-80" delay={0.5} />
        <Sticker type="sparkle" className="w-8 h-8 bottom-32 left-[5%] opacity-60" delay={1.2} />
        <Sticker type="blob" className="w-64 h-64 -bottom-32 -right-32 opacity-20 rotate-45" delay={2.0} />
      </>
    ),
    []
  );

  return (
    <section
      id="certifications"
      className="py-24 px-6 md:px-12 border-b border-black/5 bg-white/50 relative overflow-hidden"
    >
      {/* Grid background */}
      <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

      {stickers}

      {/* Header */}
      <div className="flex flex-wrap justify-between items-end gap-6 mb-12 relative z-10">
        <div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-6xl font-bold tracking-tighter text-primary flex items-start gap-2">
            <AnimatedText animation="words" trigger="scroll" stagger={0.08}>
              CERTIFICATIONS
            </AnimatedText>
            <span className="text-gray-400 text-2xl font-mono mt-2">
              ({String(filteredCertifications.length).padStart(2, "0")})
            </span>
          </h2>
          <AnimatedText
            as="p"
            animation="words"
            trigger="scroll"
            className="font-thai text-gray-500 mt-2 text-sm max-w-md"
          >
            ใบรับรองทักษะวิชาชีพและเกียรติบัตรจากการแข่งขัน
          </AnimatedText>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.name;
            return (
              <MagneticButton
                key={cat.name}
                aria-pressed={isActive}
                onClick={() => handleCategoryChange(cat.name)}
                className={`
                  px-3 sm:px-5 py-2.5 rounded-full text-xs font-mono flex items-center gap-2 transition-all duration-300 border
                  ${isActive
                    ? "bg-black text-white border-black shadow-lg scale-105"
                    : "bg-white/50 text-gray-500 border-transparent hover:bg-white hover:border-black/10 hover:text-black"
                  }
                `}
              >
                <Icon size={14} className={`transition-colors ${isActive ? "text-white" : "text-gray-400"}`} />
                {cat.name}
              </MagneticButton>
            );
          })}
        </div>
      </div>

      {/* Masonry / Bento Grid */}
      <div className={`relative z-10 grid gap-3 md:gap-4 ${isPair
        ? "grid-cols-1 md:grid-cols-2"
        : "grid-cols-2 md:grid-cols-3 lg:grid-cols-4 auto-rows-[160px] md:auto-rows-[200px] grid-flow-dense"}`}>
        {visibleCertifications.map((cert, i) => {
          // For small filtered lists, fall back to uniform sizing
          const sizeClass = isPair
            ? "aspect-[4/3]"
            : filteredCertifications.length > 4
              ? BENTO_SIZES[i % BENTO_SIZES.length]
              : "col-span-1 row-span-2";

          return (
            <CertificationCard
              key={cert.id}
              cert={cert}
              sizeClass={cert.category === "Competition" && !isPair ? `${sizeClass} max-md:col-span-2 max-md:row-span-2` : sizeClass}
              onImageClick={onImageClick}
              index={i}
            />
          );
        })}
      </div>

      {/* Footer: count + Show More */}
      <div className="mt-10 flex flex-col items-center gap-4">
        <p className="text-xs font-mono text-gray-400 tracking-widest uppercase">
          Showing {visibleCertifications.length} of {filteredCertifications.length} ·{" "}
          {activeCategory === "All" ? "All Categories" : activeCategory}
        </p>

        <div className="flex items-center gap-3">
          {hasMore && (
            <button
              onClick={handleShowMore}
              disabled={isLoading}
              className="group flex items-center gap-2.5 px-7 py-3 rounded-full border border-black/15 bg-white text-sm font-mono text-gray-600 shadow-sm hover:bg-black hover:text-white hover:border-black hover:shadow-lg transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <Loader2 size={15} className="animate-spin" />
              ) : (
                <ChevronDown size={15} className="transition-transform duration-300 group-hover:translate-y-0.5" />
              )}
              {isLoading ? "Loading..." : `Show ${Math.min(ITEMS_PER_PAGE, remaining)} more`}
            </button>
          )}
          {canCollapse && (
            <button
              onClick={handleShowLess}
              className="group flex items-center gap-2.5 px-7 py-3 rounded-full border border-black/15 bg-white text-sm font-mono text-gray-600 shadow-sm hover:bg-black hover:text-white hover:border-black hover:shadow-lg transition-all duration-300"
            >
              <ChevronUp size={15} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
              Show less
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
