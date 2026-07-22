// Built With Love - AbuiBrahim
"use client";
import { useRef, useState } from "react";

export function SpeakButton({ text, label }: { text: string; label: string }) {
  const [speaking, setSpeaking] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const speakInBrowser = () => {
    if (!("speechSynthesis" in window)) { setSpeaking(false); return; }
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "ko-KR"; utterance.rate = 0.86;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    speechSynthesis.speak(utterance);
  };
  const play = async () => {
    if (speaking) { audioRef.current?.pause(); speechSynthesis?.cancel(); setSpeaking(false); return; }
    setSpeaking(true);
    try {
      const response = await fetch("/api/tts", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text }) });
      if (response.ok && response.headers.get("content-type")?.includes("audio")) {
        const audio = new Audio(URL.createObjectURL(await response.blob()));
        audioRef.current = audio; audio.onended = () => setSpeaking(false); audio.onerror = speakInBrowser; await audio.play(); return;
      }
    } catch {  }
    speakInBrowser();
  };
  return <button type="button" className={`speak-button ${speaking ? "speaking" : ""}`} onClick={() => void play()} aria-label={`${label}: ${text}`} title={label}>
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6.7 8.5H3.5v7h3.2L11 19V5Zm4.2 3.1a5.4 5.4 0 0 1 0 7.8M17.8 5.5a9 9 0 0 1 0 13"/></svg>
  </button>;
}
