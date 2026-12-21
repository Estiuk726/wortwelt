"use client";
import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Text-to-speech uses the browser's built-in German voices (Web Speech API).
 * Quality depends on the device: desktop Chrome/Edge and iOS/macOS Safari ship good de-DE voices.
 * If none is installed we say so instead of playing English-accented audio.
 */
export interface SpeakOpts {
  rate?: number;
  pitch?: number;
  voicePreference?: "female" | "male";
  onEnd?: () => void;
}

let cachedVoices: SpeechSynthesisVoice[] = [];
function germanVoices(): SpeechSynthesisVoice[] {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return [];
  const all = window.speechSynthesis.getVoices();
  if (all.length) cachedVoices = all.filter((v) => v.lang.toLowerCase().startsWith("de"));
  return cachedVoices;
}

const FEMALE = /anna|petra|helena|katja|marlene|vicki|hedda|female|frau|amala|seraphina|louisa|elke|google deutsch$/i;
const MALE = /markus|yannick|stefan|hans|conrad|male|mann|killian|florian|jonas|daniel/i;

function pickVoice(pref?: "female" | "male") {
  const vs = germanVoices();
  if (!vs.length) return null;
  const ranked = [...vs].sort((a, b) => score(b) - score(a));
  function score(v: SpeechSynthesisVoice) {
    let s = 0;
    if (v.lang === "de-DE") s += 3;
    if (/natural|neural|premium|enhanced|google/i.test(v.name)) s += 2;
    if (pref === "female" && FEMALE.test(v.name)) s += 2;
    if (pref === "male" && MALE.test(v.name)) s += 2;
    return s;
  }
  return ranked[0];
}

export function useSpeech(defaultRate = 1) {
  const [supported, setSupported] = useState<boolean | null>(null);
  const [hasGerman, setHasGerman] = useState<boolean | null>(null);
  const [speaking, setSpeaking] = useState(false);
  const current = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    if (!("speechSynthesis" in window)) {
      setSupported(false);
      return;
    }
    setSupported(true);
    const update = () => setHasGerman(germanVoices().length > 0);
    update();
    window.speechSynthesis.addEventListener("voiceschanged", update);
    const t = setTimeout(update, 800);
    return () => {
      clearTimeout(t);
      window.speechSynthesis.removeEventListener("voiceschanged", update);
    };
  }, []);

  const stop = useCallback(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    setSpeaking(false);
  }, []);

  const speak = useCallback(
    (text: string, opts: SpeakOpts = {}) => {
      if (!("speechSynthesis" in window)) return;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "de-DE";
      const v = pickVoice(opts.voicePreference);
      if (v) u.voice = v;
      u.rate = Math.max(0.4, Math.min(1.5, (opts.rate ?? 1) * defaultRate));
      u.pitch = opts.pitch ?? 1;
      u.onstart = () => setSpeaking(true);
      u.onend = () => {
        setSpeaking(false);
        opts.onEnd?.();
      };
      u.onerror = () => setSpeaking(false);
      current.current = u;
      window.speechSynthesis.speak(u);
    },
    [defaultRate],
  );

  useEffect(() => () => stop(), [stop]);
  return { supported, hasGerman, speaking, speak, stop };
}

/* ---------------- Speech recognition (where the browser offers it) ---------------- */

interface RecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string; confidence: number }> & { isFinal: boolean }> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
}

function recognitionCtor(): (new () => RecognitionLike) | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: new () => RecognitionLike; webkitSpeechRecognition?: new () => RecognitionLike };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function useRecognition() {
  const [supported, setSupported] = useState<boolean | null>(null);
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [alternatives, setAlternatives] = useState<{ text: string; confidence: number }[]>([]);
  const [error, setError] = useState<string | null>(null);
  const rec = useRef<RecognitionLike | null>(null);

  useEffect(() => setSupported(!!recognitionCtor()), []);

  const start = useCallback(() => {
    const C = recognitionCtor();
    if (!C) return;
    setError(null);
    setTranscript("");
    setAlternatives([]);
    const r = new C();
    r.lang = "de-DE";
    r.interimResults = true;
    r.maxAlternatives = 3;
    r.continuous = false;
    r.onresult = (e) => {
      const res = e.results[e.results.length - 1];
      setTranscript(Array.from(e.results).map((x) => x[0].transcript).join(" "));
      if (res.isFinal) setAlternatives(Array.from(res).map((a) => ({ text: a.transcript, confidence: a.confidence })));
    };
    r.onerror = (e) => {
      setError(
        e.error === "not-allowed" || e.error === "service-not-allowed"
          ? "Microphone access was blocked. Allow it in your browser's site settings."
          : e.error === "no-speech"
            ? "No speech was detected. Try again a little closer to the microphone."
            : e.error === "network"
              ? "Speech recognition needs a network connection in this browser."
              : `Speech recognition stopped (${e.error}).`,
      );
      setListening(false);
    };
    r.onend = () => setListening(false);
    rec.current = r;
    r.start();
    setListening(true);
  }, []);

  const stop = useCallback(() => rec.current?.stop(), []);
  useEffect(() => () => rec.current?.abort(), []);
  return { supported, listening, transcript, alternatives, error, start, stop, setTranscript };
}

/* ---------------- Recording (for listening back to yourself) ---------------- */

export function useRecorder() {
  const [supported, setSupported] = useState<boolean | null>(null);
  const [recording, setRecording] = useState(false);
  const [url, setUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const mr = useRef<MediaRecorder | null>(null);

  useEffect(() => setSupported(typeof window !== "undefined" && !!navigator.mediaDevices?.getUserMedia && typeof MediaRecorder !== "undefined"), []);

  const start = useCallback(async () => {
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks: Blob[] = [];
      const r = new MediaRecorder(stream);
      r.ondataavailable = (e) => chunks.push(e.data);
      r.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        setUrl((old) => {
          if (old) URL.revokeObjectURL(old);
          return URL.createObjectURL(new Blob(chunks, { type: r.mimeType }));
        });
        setRecording(false);
      };
      mr.current = r;
      r.start();
      setRecording(true);
    } catch {
      setError("Couldn't access the microphone. Allow microphone access for this site and try again.");
    }
  }, []);
  const stop = useCallback(() => mr.current?.state === "recording" && mr.current.stop(), []);
  return { supported, recording, url, error, start, stop };
}
