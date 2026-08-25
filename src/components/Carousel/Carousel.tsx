import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { cn } from "@/libs/utils";

interface CarouselProps {
  items: React.ReactNode[];
  autoPlay?: boolean;
  interval?: number;
  className?: string;
  showArrows?: boolean;
  showDots?: boolean;
}

export const Carousel: React.FC<CarouselProps> = ({
  items,
  autoPlay = false,
  interval = 3000,
  className,
  showArrows = true,
  showDots = true,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const slideRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      nextSlide();
    }, interval);
    return () => clearInterval(timer);
  }, [autoPlay, interval, currentIndex]);

  const animateSlide = (direction: "left" | "right") => {
    if (slideRef.current) {
      gsap.fromTo(
        slideRef.current,
        { opacity: 0.4, x: direction === "right" ? 30 : -30 },
        { opacity: 1, x: 0, duration: 0.4, ease: "power2.out" }
      );
    }
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
    animateSlide("left");
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % items.length);
    animateSlide("right");
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    animateSlide(index > currentIndex ? "right" : "left");
  };

  if (!items || items.length === 0) return null;

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl shadow-xl w-full bg-slate-900 border border-slate-800",
        className
      )}
    >

      <div ref={slideRef} className="w-full h-full flex items-center justify-center">
        {items[currentIndex]}
      </div>
      {showArrows && items.length > 1 && (
        <div className="absolute inset-0 flex items-center justify-between p-4 pointer-events-none">
          <button
            onClick={prevSlide}
            className="pointer-events-auto bg-black/60 hover:bg-black/80 text-white p-2.5 rounded-full transition shadow-md backdrop-blur-sm"
            aria-label="Previous Slide"
          >
            ❮
          </button>
          <button
            onClick={nextSlide}
            className="pointer-events-auto bg-black/60 hover:bg-black/80 text-white p-2.5 rounded-full transition shadow-md backdrop-blur-sm"
            aria-label="Next Slide"
          >
            ❯
          </button>
        </div>
      )}
      {showDots && items.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 z-10">
          {items.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                currentIndex === index ? "bg-white w-6" : "bg-white/40 w-2 hover:bg-white/70"
              )}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

Carousel.displayName = "Carousel";