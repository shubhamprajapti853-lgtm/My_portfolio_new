import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

interface TypingOptions {
  words: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
}

export function useTypingEffect({
  words,
  typingSpeed = 68,
  deletingSpeed = 38,
  pauseDuration = 1600,
}: TypingOptions): string {
  const prefersReducedMotion = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState(words[0] ?? '');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (words.length === 0) return;
    if (prefersReducedMotion) {
      setDisplayed(words[0]);
      return;
    }

    const currentWord = words[wordIndex % words.length];

    let timeoutId: number;
    if (!isDeleting && displayed === currentWord) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), pauseDuration);
    } else if (isDeleting && displayed === '') {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
      return;
    } else {
      const nextText = isDeleting
        ? currentWord.slice(0, Math.max(0, displayed.length - 1))
        : currentWord.slice(0, displayed.length + 1);

      timeoutId = window.setTimeout(
        () => setDisplayed(nextText),
        isDeleting ? deletingSpeed : typingSpeed,
      );
    }

    return () => window.clearTimeout(timeoutId);
  }, [displayed, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseDuration, prefersReducedMotion]);

  return displayed;
}
