import type { CSSProperties } from "react";
import styles from "./typewriter-title.module.css";

interface TypewriterTitleProps {
  text: string;
}

export function TypewriterTitle({ text }: TypewriterTitleProps) {
  const characters = Array.from(text);
  const characterInterval = Math.min(
    28,
    2000 / Math.max(1, characters.length - 1),
  );

  return (
    <>
      <span className="sr-only">{text}</span>
      <span
        aria-hidden="true"
        style={
          { "--character-interval": `${characterInterval}ms` } as CSSProperties
        }
      >
        {characters.map((character, index) => (
          <span
            key={index}
            className={styles.titleCharacter}
            style={{ animationDelay: `${index * characterInterval}ms` }}
          >
            {character}
          </span>
        ))}
      </span>
    </>
  );
}
