import React, { useEffect, useState, useRef } from "react";

type TypewriterProps = {
  text?: string;
  delay?: number;
  infinite?: boolean;
  cursor?: string;
  cursorBlinkMs?: number;
  cursorClassName?: string;
  ariaLabel?: string;
  role?: string;
};

const Typewriter = ({
  text = "Your text goes here",
  delay = 100,
  infinite = false,
  cursor = "|",
  cursorBlinkMs = 500,
  cursorClassName = "",
  ariaLabel,
  role = "status",
}: TypewriterProps) => {
  const [currentText, setCurrentText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cursorOn, setCursorOn] = useState(true);
  const [isComplete, setIsComplete] = useState(false);
  const containerRef = useRef<HTMLSpanElement>(null);
  const announceRef = useRef<HTMLDivElement>(null);

  // Type effect
  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout> | undefined;

    if (currentIndex < text.length) {
      timeout = setTimeout(() => {
        setCurrentText((prev) => prev + text[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
      }, delay);
    } else if (infinite) {
      timeout = setTimeout(() => {
        setCurrentIndex(0);
        setCurrentText("");
        setIsComplete(false);
      }, delay);
    } else if (currentIndex === text.length) {
      setIsComplete(true);
    }

    return () => {
      if (timeout) clearTimeout(timeout);
    };
  }, [currentIndex, delay, infinite, text]);

  // Cursor blink
  useEffect(() => {
    const interval = setInterval(() => setCursorOn((v) => !v), cursorBlinkMs);
    return () => clearInterval(interval);
  }, [cursorBlinkMs]);

  // Announce completion to screen readers
  useEffect(() => {
    if (isComplete && announceRef.current) {
      announceRef.current.textContent = text;
    }
  }, [isComplete, text]);

  return (
    <>
      <span
        ref={containerRef}
        role={role}
        aria-label={ariaLabel || text}
        aria-live="polite"
        aria-atomic="true"
      >
        {currentText}
        <span
          className={`${cursorClassName} -ml-2 md:-ml-[0.4rem] lg:-ml-[0.7rem]`}
          style={{
            opacity: cursorOn ? 1 : 0,
            transition: "opacity 120ms linear",
          }}
          aria-hidden="true"
        >
          {cursor}
        </span>
      </span>

      {/* Hidden announcement region for screen reader users */}
      <div
        ref={announceRef}
        className="sr-only"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      />
    </>
  );
};

export default Typewriter;
