import type { ReactNode } from "react";

/**
 * Small hand-drawn vignettes in Wortel's ink style. Used as places on the learning map
 * and as markers for the daily journey. Each is a 64×64 drawing with two or three fills.
 */
const L = "var(--fox-line)";
const sw = 2.2;
const P = { stroke: L, strokeWidth: sw, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const paper = "#fffaf0";

const ART: Record<string, ReactNode> = {
  house: (
    <>
      <path d="M12,30 L32,13 L52,30" fill="none" {...P} />
      <path d="M16,28 L16,52 L48,52 L48,28 L32,15 Z" fill={paper} {...P} />
      <path d="M10,31 L32,12 L54,31 L50,34 L32,18 L14,34 Z" fill="var(--accent-bright)" {...P} />
      <rect x={27} y={36} width={10} height={16} rx={1.5} fill="var(--brand)" {...P} />
      <path d="M21,36 q2,-3 4,0 q2,-3 4,0 l-4,4 z" transform="translate(-4 -2)" fill="var(--rose)" {...P} strokeWidth={1.4} />
      <rect x={39} y={34} width={6} height={6} fill="var(--butter)" {...P} strokeWidth={1.6} />
      <path d="M6,52 L58,52" {...P} />
    </>
  ),
  nametag: (
    <>
      <rect x={8} y={18} width={48} height={32} rx={5} fill={paper} {...P} />
      <path d="M8,30 L56,30 L56,23 Q56,18 51,18 L13,18 Q8,18 8,23 Z" fill="var(--accent-bright)" {...P} />
      <text x={32} y={27.5} textAnchor="middle" fontSize={7} fontWeight={700} fill={paper} style={{ fontFamily: "var(--font-sans)" }}>HALLO</text>
      <path d="M15,41 q4,-5 8,0 t8,0 t8,0 t8,0" fill="none" {...P} />
    </>
  ),
  clock: (
    <>
      <circle cx={32} cy={35} r={17} fill={paper} {...P} />
      <path d="M17,20 a7,7 0 0 1 10,-4 M47,20 a7,7 0 0 0 -10,-4" fill="var(--butter)" {...P} />
      <path d="M32,35 L32,25 M32,35 L39,39" fill="none" {...P} />
      <path d="M22,52 L19,57 M42,52 L45,57" {...P} />
      <circle cx={32} cy={35} r={1.6} fill={L} />
    </>
  ),
  jars: (
    <>
      {[
        [8, "var(--der)"],
        [25, "var(--die)"],
        [42, "var(--das)"],
      ].map(([x, c]) => (
        <g key={x as number}>
          <rect x={x as number} y={24} width={14} height={26} rx={3} fill={paper} {...P} />
          <rect x={(x as number) - 1} y={19} width={16} height={6} rx={1.5} fill={c as string} {...P} />
          <rect x={(x as number) + 3} y={32} width={8} height={9} rx={1} fill={c as string} opacity={0.35} />
        </g>
      ))}
      <path d="M4,50 L60,50" {...P} />
    </>
  ),
  family: (
    <>
      <rect x={9} y={12} width={46} height={40} rx={3} fill="var(--butter)" {...P} />
      <rect x={14} y={17} width={36} height={30} fill={paper} {...P} strokeWidth={1.6} />
      <circle cx={24} cy={30} r={4.5} fill="var(--accent-bright)" {...P} strokeWidth={1.6} />
      <circle cx={40} cy={30} r={4.5} fill="var(--dusty)" {...P} strokeWidth={1.6} />
      <circle cx={32} cy={36} r={3.4} fill="var(--sage)" {...P} strokeWidth={1.6} />
      <path d="M17,47 q7,-10 14,0 M33,47 q7,-12 14,0" fill="none" {...P} strokeWidth={1.6} />
    </>
  ),
  market: (
    <>
      <path d="M10,26 L54,26 L54,52 L10,52 Z" fill={paper} {...P} />
      <path d="M8,26 L12,14 L52,14 L56,26 Z" fill={paper} {...P} />
      <path d="M8,26 q4,5 8,0 q4,5 8,0 q4,5 8,0 q4,5 8,0 q4,5 8,0 q4,5 8,0" fill="var(--accent-bright)" {...P} />
      <path d="M20,14 L18,26 M32,14 L32,26 M44,14 L46,26" {...P} />
      <path d="M12,40 L52,40" {...P} />
      {[18, 26, 34].map((x) => (
        <circle key={x} cx={x} cy={36} r={3.6} fill="var(--accent-bright)" {...P} strokeWidth={1.5} />
      ))}
      {[42, 48].map((x) => (
        <circle key={x} cx={x} cy={36} r={3.6} fill="var(--sage)" {...P} strokeWidth={1.5} />
      ))}
    </>
  ),
  room: (
    <>
      <path d="M12,44 L12,34 Q12,28 18,28 L40,28 Q46,28 46,34 L46,44" fill="var(--sage)" {...P} />
      <rect x={8} y={38} width={42} height={12} rx={4} fill="var(--brand)" {...P} />
      <path d="M12,50 L12,54 M46,50 L46,54" {...P} />
      <path d="M54,54 L54,22" {...P} />
      <path d="M47,22 L61,22 L57,12 L51,12 Z" fill="var(--butter)" {...P} />
      <path d="M50,54 L58,54" {...P} />
    </>
  ),
  tram: (
    <>
      <path d="M32,10 L26,4 M32,10 L38,4 M20,4 L44,4" fill="none" {...P} />
      <rect x={12} y={12} width={40} height={36} rx={7} fill="var(--butter)" {...P} />
      <rect x={17} y={18} width={13} height={12} rx={2} fill={paper} {...P} strokeWidth={1.6} />
      <rect x={34} y={18} width={13} height={12} rx={2} fill={paper} {...P} strokeWidth={1.6} />
      <path d="M12,36 L52,36" {...P} />
      <circle cx={20} cy={42} r={2} fill={L} />
      <circle cx={44} cy={42} r={2} fill={L} />
      <path d="M18,48 L14,56 M46,48 L50,56 M6,56 L58,56" {...P} />
    </>
  ),
  briefcase: (
    <>
      <path d="M25,20 L25,15 Q25,12 28,12 L36,12 Q39,12 39,15 L39,20" fill="none" {...P} />
      <rect x={10} y={20} width={44} height={30} rx={4} fill="var(--accent-bright)" {...P} />
      <path d="M10,32 L54,32" {...P} />
      <rect x={28} y={29} width={8} height={7} rx={1.5} fill="var(--butter)" {...P} strokeWidth={1.6} />
    </>
  ),
  bicycle: (
    <>
      <circle cx={16} cy={42} r={10} fill="none" {...P} />
      <circle cx={48} cy={42} r={10} fill="none" {...P} />
      <path d="M16,42 L27,26 L42,26 L48,42 M27,26 L33,42 L42,26 M33,42 L16,42" fill="none" stroke="var(--brand)" strokeWidth={2.6} strokeLinejoin="round" strokeLinecap="round" />
      <path d="M24,22 L31,22 M40,20 L44,20 L42,26" fill="none" {...P} />
      <circle cx={33} cy={42} r={2.2} fill="var(--butter)" {...P} strokeWidth={1.4} />
    </>
  ),
  letter: (
    <>
      <rect x={8} y={18} width={42} height={30} rx={3} fill={paper} {...P} />
      <path d="M8,21 L29,36 L50,21" fill="none" {...P} />
      <path d="M38,8 Q38,4 42,4 L56,4 Q60,4 60,8 L60,16 Q60,20 56,20 L48,20 L43,25 L44,20 L42,20 Q38,20 38,16 Z" fill="var(--sage)" {...P} />
      <circle cx={45} cy={12} r={1.3} fill={L} />
      <circle cx={49} cy={12} r={1.3} fill={L} />
      <circle cx={53} cy={12} r={1.3} fill={L} />
    </>
  ),
  "flag-a1": (
    <>
      <path d="M4,54 Q20,30 32,34 Q44,28 60,54 Z" fill="var(--sage)" {...P} />
      <path d="M32,34 L32,8" {...P} />
      <path d="M32,9 L50,13 L32,19" fill="var(--accent-bright)" {...P} />
      <text x={39} y={16.5} fontSize={6} fontWeight={800} fill={paper} style={{ fontFamily: "var(--font-sans)" }}>A1</text>
    </>
  ),
  "flag-a2": (
    <>
      <path d="M2,56 L20,26 L30,38 L40,18 L62,56 Z" fill="var(--dusty)" {...P} />
      <path d="M36,25 L40,18 L44,26 Q40,24 36,25 Z" fill={paper} {...P} strokeWidth={1.4} />
      <path d="M40,18 L40,4" {...P} />
      <path d="M40,5 L56,9 L40,14" fill="var(--butter)" {...P} />
      <text x={45} y={12} fontSize={5.5} fontWeight={800} fill={L} style={{ fontFamily: "var(--font-sans)" }}>A2</text>
    </>
  ),
  camera: (
    <>
      <path d="M10,22 L22,22 L26,15 L38,15 L42,22 L54,22 L54,50 L10,50 Z" fill="var(--dusty)" {...P} />
      <circle cx={32} cy={35} r={10} fill={paper} {...P} />
      <circle cx={32} cy={35} r={5} fill="var(--brand)" {...P} strokeWidth={1.6} />
      <rect x={45} y={26} width={5} height={3} fill="var(--butter)" {...P} strokeWidth={1.2} />
    </>
  ),
  kettle: (
    <>
      <path d="M16,50 L18,30 Q20,22 32,22 Q44,22 46,30 L48,50 Z" fill="var(--sage)" {...P} />
      <path d="M46,32 L56,24" fill="none" {...P} strokeWidth={3} />
      <path d="M24,22 Q24,12 32,12 Q40,12 40,22" fill="none" {...P} />
      <path d="M12,50 L52,50" {...P} />
      <path d="M54,18 q-3,-4 0,-8 M58,16 q-3,-4 0,-8" fill="none" {...P} strokeWidth={1.6} opacity={0.6} />
    </>
  ),
  blocks: (
    <>
      <rect x={6} y={34} width={16} height={16} rx={2.5} fill="var(--nom)" {...P} />
      <rect x={24} y={24} width={16} height={26} rx={2.5} fill="var(--accent-bright)" {...P} />
      <rect x={42} y={34} width={16} height={16} rx={2.5} fill="var(--dat)" {...P} />
      <rect x={15} y={14} width={16} height={10} rx={2.5} fill="var(--gen)" {...P} />
      <path d="M2,50 L62,50" {...P} />
    </>
  ),
  train: (
    <>
      <path d="M8,48 L8,22 Q8,14 16,14 L40,14 Q50,14 54,26 L56,34 L56,48 Z" fill="var(--brand)" {...P} />
      <rect x={14} y={20} width={10} height={10} rx={2} fill={paper} {...P} strokeWidth={1.6} />
      <rect x={28} y={20} width={10} height={10} rx={2} fill={paper} {...P} strokeWidth={1.6} />
      <path d="M42,20 L48,20 L52,30 L42,30 Z" fill="var(--butter)" {...P} strokeWidth={1.6} />
      <path d="M8,38 L56,38" stroke="var(--accent-bright)" strokeWidth={3} />
      <circle cx={18} cy={50} r={4} fill={paper} {...P} />
      <circle cx={44} cy={50} r={4} fill={paper} {...P} />
      <path d="M2,56 L62,56" {...P} />
    </>
  ),
  pharmacy: (
    <>
      <rect x={12} y={14} width={40} height={36} rx={6} fill={paper} {...P} />
      <path d="M27,20 L37,20 L37,27 L44,27 L44,37 L37,37 L37,44 L27,44 L27,37 L20,37 L20,27 L27,27 Z" fill="var(--good)" {...P} />
      <path d="M26,14 L26,9 Q26,6 29,6 L35,6 Q38,6 38,9 L38,14" fill="none" {...P} />
    </>
  ),
  laptop: (
    <>
      <rect x={14} y={14} width={36} height={26} rx={3} fill="var(--dusty)" {...P} />
      <rect x={18} y={18} width={28} height={18} rx={1} fill={paper} {...P} strokeWidth={1.4} />
      <path d="M22,24 L36,24 M22,29 L40,29" {...P} strokeWidth={1.4} />
      <path d="M6,44 L58,44 L54,50 L10,50 Z" fill="var(--sand)" {...P} />
    </>
  ),
  cafe: (
    <>
      <path d="M10,32 L10,44 Q10,50 16,50 L22,50 Q28,50 28,44 L28,32 Z" fill={paper} {...P} />
      <path d="M28,36 q6,0 6,4 q0,4 -6,4" fill="none" {...P} />
      <path d="M36,32 L36,44 Q36,50 42,50 L48,50 Q54,50 54,44 L54,32 Z" fill="var(--accent-bright)" {...P} />
      <path d="M4,54 L60,54" {...P} />
      <path d="M28,22 q-3,-3 0,-7 q3,-3 0,-7 M38,22 q-3,-3 0,-7" fill="none" {...P} strokeWidth={1.6} opacity={0.6} />
      <path d="M33,20 q1.5,-3 3,0 q1.5,-3 3,0 l-3,3.5 z" transform="translate(-3 -6)" fill="var(--rose)" {...P} strokeWidth={1.2} />
    </>
  ),
  mountains: (
    <>
      <circle cx={46} cy={16} r={7} fill="var(--butter)" {...P} />
      <path d="M2,52 L22,22 L34,38 L42,28 L62,52 Z" fill="var(--sage)" {...P} />
      <path d="M17,30 L22,22 L27,29 Q22,27 17,30 Z" fill={paper} {...P} strokeWidth={1.4} />
      <path d="M8,20 q0,-6 6,-6 q2,-5 8,-3 q6,0 6,6 q0,3 -3,3 L11,20 Q8,20 8,20 Z" fill={paper} {...P} strokeWidth={1.8} />
    </>
  ),
  bridge: (
    <>
      <path d="M2,40 Q32,12 62,40" fill="none" stroke="var(--accent-bright)" strokeWidth={3.2} strokeLinecap="round" />
      <path d="M2,40 L62,40" {...P} />
      {[12, 22, 32, 42, 52].map((x) => (
        <path key={x} d={`M${x},40 L${x},${x === 32 ? 26 : x === 22 || x === 42 ? 29 : 35}`} {...P} strokeWidth={1.6} />
      ))}
      <path d="M2,50 q6,-3 12,0 t12,0 t12,0 t12,0 t12,0" fill="none" stroke="var(--dusty)" strokeWidth={2.4} strokeLinecap="round" />
    </>
  ),
  signpost: (
    <>
      <path d="M30,8 L30,56" {...P} strokeWidth={3} />
      <path d="M30,14 L52,14 L58,20 L52,26 L30,26 Z" fill="var(--butter)" {...P} />
      <path d="M30,30 L10,30 L4,36 L10,42 L30,42 Z" fill="var(--sage)" {...P} />
      <path d="M36,20 L48,20 M14,36 L24,36" {...P} strokeWidth={1.6} />
      <path d="M18,56 L42,56" {...P} />
    </>
  ),
  inkpen: (
    <>
      <rect x={8} y={14} width={34} height={40} rx={2} fill={paper} {...P} />
      <path d="M14,24 L36,24 M14,31 L36,31 M14,38 L30,38" {...P} strokeWidth={1.5} />
      <path d="M58,8 L36,46 L33,52 L38,48 L60,10 Z" fill="var(--brand)" {...P} />
      <path d="M33,52 L36,46 L38,48 Z" fill={L} />
    </>
  ),
  /* daily journey stops */
  "stop-grammar": (
    <>
      <rect x={6} y={22} width={16} height={20} rx={3} fill="var(--nom)" {...P} />
      <rect x={24} y={22} width={14} height={20} rx={3} fill="var(--accent-bright)" {...P} />
      <rect x={40} y={22} width={18} height={20} rx={3} fill="var(--dat)" {...P} />
      <path d="M31,14 L31,20 M28,17 L31,20 L34,17" fill="none" {...P} strokeWidth={1.8} />
    </>
  ),
  "stop-vocabulary": (
    <>
      <rect x={12} y={18} width={40} height={28} rx={3} fill={paper} {...P} transform="rotate(-6 32 32)" />
      <rect x={12} y={18} width={40} height={7} rx={2} fill="var(--butter)" {...P} transform="rotate(-6 32 32)" />
      <path d="M20,36 L42,33.5" {...P} transform="rotate(0)" strokeWidth={2.4} stroke="var(--der)" />
    </>
  ),
  "stop-listening": (
    <>
      <path d="M14,38 L14,30 Q14,14 32,14 Q50,14 50,30 L50,38" fill="none" {...P} strokeWidth={3} />
      <rect x={8} y={34} width={12} height={16} rx={4} fill="var(--dusty)" {...P} />
      <rect x={44} y={34} width={12} height={16} rx={4} fill="var(--dusty)" {...P} />
      <path d="M26,36 q2,4 0,8 M31,33 q4,7 0,14 M36,30 q6,10 0,20" fill="none" {...P} strokeWidth={1.6} opacity={0.7} />
    </>
  ),
  "stop-speaking": (
    <>
      <path d="M8,14 Q8,10 12,10 L38,10 Q42,10 42,14 L42,30 Q42,34 38,34 L20,34 L13,41 L14,34 L12,34 Q8,34 8,30 Z" fill="var(--sage)" {...P} />
      <path d="M26,30 Q26,26 30,26 L52,26 Q56,26 56,30 L56,44 Q56,48 52,48 L50,48 L51,55 L44,48 L30,48 Q26,48 26,44 Z" fill={paper} {...P} />
      <path d="M33,37 L49,37" {...P} strokeWidth={1.6} />
    </>
  ),
  "stop-review": (
    <>
      <rect x={18} y={20} width={30} height={22} rx={3} fill="var(--sand)" {...P} transform="rotate(8 33 31)" />
      <rect x={14} y={22} width={30} height={22} rx={3} fill={paper} {...P} />
      <path d="M50,40 A14,14 0 0 1 30,52" fill="none" {...P} stroke="var(--brand)" strokeWidth={2.6} />
      <path d="M33,48 L29,52 L34,55" fill="none" {...P} stroke="var(--brand)" strokeWidth={2.4} />
    </>
  ),
};

export const UNIT_ART: Record<string, keyof typeof ART> = {
  "a1-u1": "house",
  "a1-u2": "nametag",
  "a1-u3": "clock",
  "a1-u4": "jars",
  "a1-u5": "family",
  "a1-u6": "market",
  "a1-u7": "room",
  "a1-u8": "tram",
  "a1-u9": "briefcase",
  "a1-u10": "bicycle",
  "a1-u11": "letter",
  "a1-u12": "flag-a1",
  "a2-u1": "camera",
  "a2-u2": "kettle",
  "a2-u3": "blocks",
  "a2-u4": "train",
  "a2-u5": "pharmacy",
  "a2-u6": "laptop",
  "a2-u7": "cafe",
  "a2-u8": "mountains",
  "a2-u9": "bridge",
  "a2-u10": "signpost",
  "a2-u11": "inkpen",
  "a2-u12": "flag-a2",
};

export function Vignette({ name, size = 64, className, label }: { name: string; size?: number; className?: string; label?: string }) {
  const art = ART[name];
  if (!art) return null;
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} className={className} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {art}
    </svg>
  );
}

export const VIGNETTE_NAMES = Object.keys(ART);
