"use client";

import { useEffect, useState } from "react";

const DURATION_MS = 2600;
const EXIT_MS = 1000;
const TEXTURE =
  "data:image/jpeg;base64,/9j/2wBDABwUFRkVEhwZFxkgHhwiK0cuKycnK1c+QjRHZ1tta2VbZGJygKSLcnmbe2JkjsKQm6mut7m3bonJ18ey1qS0t7D/2wBDAR4gICslK1QuLlSwdWR1sLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLD/wAARCABwAMgDASIAAhEBAxEB/8QAGQABAQEBAQEAAAAAAAAAAAAAAAECBQQD/8QAFhABAQEAAAAAAAAAAAAAAAAAAAER/8QAGAEBAQEBAQAAAAAAAAAAAAAAAAECAwT/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwDws01LXJ7y1m0tS0DUNTQBNAAQFQBBFAQAAAAUAUxcFBcMFBcEVrUtTU1WS1LS1nRF1NQBRAFEUAAAFBBQEXFwwExcXFwVMMaxcFZxcXFxFTBrAHx1NEVgQRUAAAAUBFUFAUBRcMawGcXGsXAZxcaxcQZxcaxcFZxcaxcBnBvAV4UBpgQBBFQRQBVBUUUigNRI1BSRZFkWRAkWRZGpASRZGpFkBnGsaxcBjFxrFwGcGsAcoBpkAAAABQFRUVYsIsFWNRI1AWRqQkakQJGpCRuQEkakJGpATFxrFwRnFxcXAZwawBxFQaZVABQBRUUUWCxBY1GY1BWo1GY3EVqNRmNwRqNSJGoCyNSJGoIYooGGKACgOCIrTIACgCioqKqxFgqxqJGoK1GozG4itRuMRuCNxqMxqCNRqMxqAqoogqKAAD//2Q==";

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.dataset.intro = "loading";

    const started = performance.now();
    let exitTimer = 0;

    const frame = window.setInterval(() => {
      const value = Math.min(
        100,
        Math.round(((performance.now() - started) / DURATION_MS) * 100),
      );
      setProgress(value);

      if (value >= 100) {
        window.clearInterval(frame);
        document.documentElement.dataset.intro = "ready";
        setLeaving(true);
        exitTimer = window.setTimeout(() => {
          document.body.style.overflow = previousOverflow;
          setVisible(false);
        }, EXIT_MS);
      }
    }, 20);

    return () => {
      window.clearInterval(frame);
      window.clearTimeout(exitTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Cargando ${progress}%`}
      className={`fixed inset-0 z-50 overflow-hidden bg-cover bg-center text-white transition-transform duration-1000 ease-[cubic-bezier(0.77,0,0.18,1)] ${
        leaving ? "-translate-y-full" : "translate-y-0"
      }`}
      style={{ backgroundImage: `url("${TEXTURE}")` }}
    >
      <img
        src="/descargar.jpg"
        alt=""
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-start px-6 pb-6 sm:px-10 sm:pb-8">
        <p className="text-left text-[clamp(4.5rem,11vw,9rem)] font-normal leading-[0.8] tracking-[-0.04em] tabular-nums">
          {progress}%
        </p>
        <div className="relative mt-4 h-px w-full bg-[#f08080]">
          <div
            className="absolute top-0 left-0 h-[2px] bg-white"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
