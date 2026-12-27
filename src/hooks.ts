import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { L } from "./data/content";

export type Lang = "en" | "id";
export const LangContext = createContext<Lang>("en");
/** Ambil teks sesuai bahasa aktif */
export const useT = () => {
  const lang = useContext(LangContext);
  return (x: L) => x[lang];
};

export function initialLang(): Lang {
  try {
    const saved = localStorage.getItem("lang");
    if (saved === "en" || saved === "id") return saved;
  } catch { /* abaikan */ }
  return navigator.language?.toLowerCase().startsWith("id") ? "id" : "en";
}

export function initialTheme(): "dark" | "light" {
  const t = document.documentElement.dataset.theme;
  return t === "light" ? "light" : "dark";
}

/** Munculkan elemen dengan fade saat masuk layar */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("in");
      return;
    }
    // threshold 0 + margin bawah: elemen tinggi (mis. daftar sertifikat di HP)
    // tetap ter-reveal begitu mulai masuk layar, tidak menunggu 12% tingginya terlihat.
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); } }),
      { threshold: 0, rootMargin: "0px 0px -10% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

/** Efek mengetik bergantian untuk daftar teks */
export function useTyped(words: string[], enabled = true) {
  const [text, setText] = useState(words[0] ?? "");
  const key = words.join("|");
  useEffect(() => {
    if (!enabled || matchMedia("(prefers-reduced-motion: reduce)").matches) { setText(words[0] ?? ""); return; }
    let w = 0, i = 0, del = false, timer: number;
    const tick = () => {
      const word = words[w];
      i += del ? -1 : 1;
      setText(word.slice(0, i));
      let wait = del ? 35 : 70;
      if (!del && i === word.length) { del = true; wait = 1600; }
      else if (del && i === 0) { del = false; w = (w + 1) % words.length; wait = 350; }
      timer = window.setTimeout(tick, wait);
    };
    timer = window.setTimeout(tick, 600);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, enabled]);
  return text;
}
