import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { cn } from "@/libs/utils";

interface LayoutProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "centered" | "sidebar";
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  className,
  variant = "default",
}) => {
  const layoutRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (layoutRef.current) {
      gsap.fromTo(
        layoutRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }
      );
    }
  }, []);

  const variantClasses = {
    default: "min-h-screen flex flex-col",
    centered: "min-h-screen flex flex-col items-center justify-center p-6",
    sidebar: "min-h-screen grid grid-cols-1 md:grid-cols-[260px_1fr]",
  };

  return (
    <div
      ref={layoutRef}
      className={cn(
        "w-full bg-background text-foreground transition-colors duration-300",
        variantClasses[variant],
        className
      )}
    >
      {children}
    </div>
  );
};

Layout.displayName = "Layout";
export default Layout;