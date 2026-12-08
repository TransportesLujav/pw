"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  waitForIntro?: boolean;
  variant?: "fade" | "shift";
};

function useInView<T extends HTMLElement>(waitForIntro = false) {
  const ref = useRef<T>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }

    let intersecting = false;
    let introReady =
      !waitForIntro || document.documentElement.dataset.intro === "ready";

    const update = () => setShown(intersecting && introReady);

    const observer = new IntersectionObserver(
      ([entry]) => {
        intersecting = Boolean(entry?.isIntersecting);
        update();
      },
      { threshold: 0.22 },
    );

    observer.observe(node);

    const introObserver = new MutationObserver(() => {
      introReady =
        !waitForIntro || document.documentElement.dataset.intro === "ready";
      update();
    });

    if (waitForIntro) {
      introObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-intro"],
      });
    }

    return () => {
      observer.disconnect();
      introObserver.disconnect();
    };
  }, [waitForIntro]);

  return { ref, shown };
}

export function RevealLines({
  lines,
  className = "",
  as = "h2",
  waitForIntro = false,
}: {
  lines: string[];
  className?: string;
  as?: "h1" | "h2";
  waitForIntro?: boolean;
}) {
  const { ref, shown } = useInView<HTMLHeadingElement>(waitForIntro);
  const Tag = as;

  return (
    <Tag ref={ref} data-reveal={shown ? "in" : "out"} className={className}>
      {lines.map((line, index) => (
        <span key={line} className="reveal-line">
          <span style={{ transitionDelay: `${index * 110}ms` }}>{line}</span>
        </span>
      ))}
    </Tag>
  );
}

export default function Reveal({
  children,
  className = "",
  delay = 0,
  waitForIntro = false,
  variant = "fade",
}: RevealProps) {
  const { ref, shown } = useInView<HTMLDivElement>(waitForIntro);

  return (
    <div
      ref={ref}
      data-reveal={shown ? "in" : "out"}
      className={`${variant === "shift" ? "reveal-shift" : "reveal-fade"} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
