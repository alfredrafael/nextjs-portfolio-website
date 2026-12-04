import styles from "./typewriter-title.module.css";

interface TypewriterTitleProps {
  text: string;
}

export function TypewriterTitle({ text }: TypewriterTitleProps) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {Array.from(text).map((character, index) => (
          <span
            key={index}
            className={styles.titleCharacter}
            style={{ animationDelay: `${index * 28}ms` }}
          >
            {character}
          </span>
        ))}
      </span>
    </>
  );
}
