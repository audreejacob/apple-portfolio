import { useEffect, useState } from "react";
import { cn } from "../lib/utils";

export function TypingAnimation({
  children,
  className,
  duration = 150,
  delay = 0,
}) {
  const [displayedText, setDisplayedText] = useState("");
  const text = typeof children === "string" ? children : "";

  useEffect(() => {
    let intervalId;
    const timeoutId = setTimeout(() => {
      let i = 0;
      intervalId = setInterval(() => {
        if (i < text.length) {
          setDisplayedText(text.slice(0, i + 1));
          i++;
        } else {
          clearInterval(intervalId);
        }
      }, duration);
    }, delay);

    return () => {
      clearTimeout(timeoutId);
      clearInterval(intervalId);
    };
  }, [text, duration, delay]);

  return (
    <h1 className={cn(className)}>
      {displayedText}
    </h1>
  );
}
