import { useEffect, useState } from "react";

/** Extremely subtle vertical scroll-progress rule fixed to the right edge. */
export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      const max = scrollHeight - clientHeight;
      setProgress(max > 0 ? scrollTop / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed right-4 top-1/2 z-40 hidden h-40 w-px -translate-y-1/2 bg-line/70 md:block lg:right-6"
    >
      <div
        className="w-full bg-signal transition-[height] duration-150 ease-out"
        style={{ height: `${progress * 100}%` }}
      />
    </div>
  );
}
