"use client";
import { useId } from "react";

/**
 * Wortel, the Wortwelt fox. One hand-drawn character built from shared parts (head,
 * body, tail, limbs) so every pose stays consistent; each pose changes only the arms,
 * eyes, mouth, head tilt and a prop. A small turbulence displacement gives the lines a
 * slightly imperfect, inked look.
 */
export type WortelPose =
  | "welcome"
  | "reading"
  | "card"
  | "thinking"
  | "celebrating"
  | "pointing"
  | "confused"
  | "encouraging"
  | "backpack"
  | "sleeping";

export const WORTEL_POSES: WortelPose[] = ["welcome", "reading", "card", "thinking", "celebrating", "pointing", "confused", "encouraging", "backpack", "sleeping"];

const LINE = "var(--fox-line)";
const FUR = "var(--fox)";
const FUR_DARK = "var(--fox-dark)";
const CREAM = "var(--fox-cream)";

type Eyes = "open" | "happy" | "closed" | "down" | "up" | "wide";
type Mouth = "smile" | "open" | "small" | "wavy" | "sleep";

interface PoseSpec {
  tilt: number;
  eyes: Eyes;
  mouth: Mouth;
  left: string; // arm path from left shoulder
  right: string;
  leftPaw?: [number, number];
  rightPaw?: [number, number];
  armsInFront?: boolean;
  ears?: "up" | "droop";
  brows?: "raised" | "thinking" | "none";
}

const REST_L = "M82,134 Q71,152 79,170";
const REST_R = "M118,134 Q129,152 121,170";

const POSES: Record<WortelPose, PoseSpec> = {
  welcome: { tilt: -4, eyes: "open", mouth: "smile", left: REST_L, right: "M118,134 Q152,128 160,94", rightPaw: [161, 90] },
  reading: { tilt: 6, eyes: "down", mouth: "small", left: "M82,134 Q74,152 86,162", right: "M118,134 Q126,152 114,162", armsInFront: true },
  card: { tilt: -3, eyes: "open", mouth: "smile", left: "M82,134 Q68,156 66,172", right: "M118,134 Q134,152 134,167", armsInFront: true },
  thinking: { tilt: 8, eyes: "up", mouth: "small", left: REST_L, right: "M118,134 Q136,142 116,124", rightPaw: [114, 122], brows: "thinking" },
  celebrating: { tilt: 0, eyes: "happy", mouth: "open", left: "M82,134 Q48,130 36,90", right: "M118,134 Q152,130 164,90", leftPaw: [35, 86], rightPaw: [165, 86] },
  pointing: { tilt: -6, eyes: "open", mouth: "smile", left: REST_L, right: "M118,134 Q146,138 170,128", rightPaw: [173, 127] },
  confused: { tilt: -12, eyes: "wide", mouth: "wavy", left: "M82,134 Q56,124 62,78", right: REST_R, leftPaw: [63, 74], ears: "droop", brows: "raised" },
  encouraging: { tilt: 4, eyes: "happy", mouth: "smile", left: REST_L, right: "M118,134 Q142,144 142,118", rightPaw: [142, 113] },
  backpack: { tilt: -3, eyes: "open", mouth: "smile", left: "M82,134 Q74,148 87,152", right: "M118,134 Q126,148 113,152" },
  sleeping: { tilt: 14, eyes: "closed", mouth: "sleep", left: "M82,134 Q76,156 92,166", right: "M118,134 Q124,156 108,166", ears: "droop" },
};

/** A limb drawn twice: an ink outline under a fur stroke, so it reads as a filled shape. */
function Limb({ d }: { d: string }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={LINE} strokeWidth={15} />
      <path d={d} stroke={FUR} strokeWidth={10.5} />
    </g>
  );
}

function Paw({ at, thumb }: { at: [number, number]; thumb?: boolean }) {
  const [x, y] = at;
  return (
    <g>
      <circle cx={x} cy={y} r={6.6} fill={CREAM} stroke={LINE} strokeWidth={2.4} />
      {thumb && <path d={`M${x - 1},${y - 5} q1,-7 5,-8`} fill="none" stroke={LINE} strokeWidth={2.4} strokeLinecap="round" />}
    </g>
  );
}

function EyePair({ kind }: { kind: Eyes }) {
  const xs = [85, 115];
  return (
    <g>
      {xs.map((x) => {
        switch (kind) {
          case "happy":
            return <path key={x} d={`M${x - 5.5},88 Q${x},80.5 ${x + 5.5},88`} fill="none" stroke={LINE} strokeWidth={2.8} strokeLinecap="round" />;
          case "closed":
            return <path key={x} d={`M${x - 5.5},86 Q${x},91 ${x + 5.5},86`} fill="none" stroke={LINE} strokeWidth={2.6} strokeLinecap="round" />;
          case "down":
            return (
              <g key={x}>
                <ellipse cx={x} cy={89} rx={3.8} ry={3.6} fill={LINE} />
                <path d={`M${x - 5.5},84.5 Q${x},83 ${x + 5.5},84.5`} fill="none" stroke={LINE} strokeWidth={2} strokeLinecap="round" />
              </g>
            );
          case "up":
            return (
              <g key={x}>
                <ellipse cx={x + 1.5} cy={82.5} rx={4} ry={5} fill={LINE} />
                <circle cx={x + 2.6} cy={80.6} r={1.3} fill="#fff" />
              </g>
            );
          case "wide":
            return (
              <g key={x}>
                <circle cx={x} cy={85} r={5.6} fill="#fffaf0" stroke={LINE} strokeWidth={2} />
                <circle cx={x + 0.8} cy={85.6} r={2.8} fill={LINE} />
              </g>
            );
          default:
            return (
              <g key={x}>
                <ellipse cx={x} cy={85} rx={4.2} ry={5.3} fill={LINE} />
                <circle cx={x + 1.4} cy={83} r={1.5} fill="#fff" />
              </g>
            );
        }
      })}
    </g>
  );
}

function MouthShape({ kind }: { kind: Mouth }) {
  switch (kind) {
    case "open":
      return <path d="M92.5,116 Q100,129 107.5,116 Q100,119 92.5,116 Z" fill="#7a2f24" stroke={LINE} strokeWidth={2} strokeLinejoin="round" />;
    case "small":
      return <path d="M96.5,118 Q100,120.5 103.5,118" fill="none" stroke={LINE} strokeWidth={2.2} strokeLinecap="round" />;
    case "wavy":
      return <path d="M93,119 q2.5,-2.5 5,0 t5,0 t3.5,-0.5" fill="none" stroke={LINE} strokeWidth={2.2} strokeLinecap="round" />;
    case "sleep":
      return <ellipse cx={100} cy={119} rx={2} ry={1.6} fill={LINE} />;
    default:
      return <path d="M93.5,116.5 Q97,121 100,117.5 Q103,121 106.5,116.5" fill="none" stroke={LINE} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />;
  }
}

function Head({ spec }: { spec: PoseSpec }) {
  const droop = spec.ears === "droop";
  return (
    <g transform={`rotate(${spec.tilt} 100 112)`}>
      {/* ears */}
      <g transform={droop ? "rotate(-14 76 56)" : undefined}>
        <path d="M66,62 L58,22 C71,26 84,38 89,51 Z" fill={FUR} stroke={LINE} strokeWidth={2.6} strokeLinejoin="round" />
        <path d="M69,55 L64,32 C72,36 79,43 83,50 Z" fill={LINE} opacity={0.82} />
      </g>
      <g transform={droop ? "rotate(14 124 56)" : undefined}>
        <path d="M134,62 L142,22 C129,26 116,38 111,51 Z" fill={FUR} stroke={LINE} strokeWidth={2.6} strokeLinejoin="round" />
        <path d="M131,55 L136,32 C128,36 121,43 117,50 Z" fill={LINE} opacity={0.82} />
      </g>
      {/* head */}
      <path
        d="M61,80 C60,58 78,45 100,45 C122,45 140,58 139,80 C140,91 148,99 153,103 C138,113 121,123 100,125 C79,123 62,113 47,103 C52,99 60,91 61,80 Z"
        fill={FUR}
        stroke={LINE}
        strokeWidth={2.8}
        strokeLinejoin="round"
      />
      {/* forehead stripe of darker fur */}
      <path d="M94,49 C96,58 104,58 106,49" fill="none" stroke={FUR_DARK} strokeWidth={3} strokeLinecap="round" opacity={0.7} />
      {/* cream mask */}
      <path
        d="M50,103.5 C63,98 77,95 89,101 C94,104 97,107 100,108.5 C103,107 106,104 111,101 C123,95 137,98 150,103.5 C136,113 120,122 100,124 C80,122 64,113 50,103.5 Z"
        fill={CREAM}
        stroke={LINE}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      {/* blush */}
      <ellipse cx={72} cy={99} rx={6} ry={3.2} fill="var(--rose)" opacity={0.55} />
      <ellipse cx={128} cy={99} rx={6} ry={3.2} fill="var(--rose)" opacity={0.55} />
      {spec.brows === "thinking" && <path d="M108,73 Q115,69 122,72" fill="none" stroke={LINE} strokeWidth={2.4} strokeLinecap="round" />}
      {spec.brows === "raised" && (
        <>
          <path d="M78,72 Q85,66 92,71" fill="none" stroke={LINE} strokeWidth={2.4} strokeLinecap="round" />
          <path d="M109,74 Q115,72 121,75" fill="none" stroke={LINE} strokeWidth={2.4} strokeLinecap="round" />
        </>
      )}
      <EyePair kind={spec.eyes} />
      {/* nose */}
      <path d="M95,110.5 Q100,107.5 105,110.5 Q103,115 100,115.5 Q97,115 95,110.5 Z" fill={LINE} />
      <MouthShape kind={spec.mouth} />
    </g>
  );
}

function Body() {
  return (
    <g>
      <path d="M79,120 C61,136 53,170 58,192 Q100,204 142,192 C147,170 139,136 121,120 Z" fill={FUR} stroke={LINE} strokeWidth={2.8} strokeLinejoin="round" />
      <path d="M87,124 C80,145 84,170 100,183 C116,170 120,145 113,124 Q100,131 87,124 Z" fill={CREAM} stroke={LINE} strokeWidth={2} strokeLinejoin="round" />
      {/* tufts on the chest */}
      <path d="M95,140 l5,5 l5,-5" fill="none" stroke={LINE} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" opacity={0.45} />
    </g>
  );
}

function Feet() {
  return (
    <g>
      <ellipse cx={82} cy={196} rx={13} ry={7} fill={LINE} />
      <ellipse cx={118} cy={196} rx={13} ry={7} fill={LINE} />
      <ellipse cx={82} cy={194.5} rx={10} ry={4.5} fill={FUR_DARK} />
      <ellipse cx={118} cy={194.5} rx={10} ry={4.5} fill={FUR_DARK} />
    </g>
  );
}

function Tail({ curled }: { curled?: boolean }) {
  if (curled) {
    return (
      <g>
        <path d="M60,190 C30,196 18,172 34,160 C46,152 60,160 58,172 C70,178 84,192 60,190 Z" fill={FUR} stroke={LINE} strokeWidth={2.8} strokeLinejoin="round" />
        <path d="M34,160 C46,152 60,160 58,172 C50,168 40,164 34,160 Z" fill={CREAM} stroke={LINE} strokeWidth={2} strokeLinejoin="round" />
      </g>
    );
  }
  return (
    <g>
      <path d="M136,188 C174,193 196,160 183,127 C174,106 153,104 149,121 C160,140 159,168 136,176 Z" fill={FUR} stroke={LINE} strokeWidth={2.8} strokeLinejoin="round" />
      <path d="M183,127 C174,106 153,104 149,121 C158,126 172,126 183,127 Z" fill={CREAM} stroke={LINE} strokeWidth={2} strokeLinejoin="round" />
    </g>
  );
}

/* ---------- props ---------- */

function Book() {
  return (
    <g strokeLinejoin="round">
      <path d="M70,150 L100,156 L130,150 L130,176 L100,182 L70,176 Z" fill="var(--brand)" stroke={LINE} strokeWidth={2.4} />
      <path d="M73,147 L100,153 L100,178 L73,172 Z" fill="#fffaf0" stroke={LINE} strokeWidth={2} />
      <path d="M127,147 L100,153 L100,178 L127,172 Z" fill="#fffaf0" stroke={LINE} strokeWidth={2} />
      <path d="M78,155 l16,3.4 M78,161 l16,3.4 M78,167 l11,2.4 M106,158.4 l16,-3.4 M106,164.4 l16,-3.4 M106,170.4 l10,-2.2" stroke={LINE} strokeWidth={1.3} opacity={0.5} strokeLinecap="round" />
    </g>
  );
}

function VocabCard() {
  return (
    <g>
      <g transform="rotate(-5 100 158)">
        <rect x={60} y={140} width={80} height={40} rx={4} fill="#fffaf0" stroke={LINE} strokeWidth={2.4} />
        <rect x={60} y={140} width={80} height={8} rx={3} fill="var(--butter)" stroke={LINE} strokeWidth={2} />
        <text x={100} y={168} textAnchor="middle" style={{ fontFamily: "var(--font-de)" }} fontSize={12} fill="var(--der)" fontWeight={600}>
          der Fuchs
        </text>
      </g>
      <Paw at={[65, 175]} />
      <Paw at={[135, 170]} />
    </g>
  );
}

function Backpack({ front }: { front?: boolean }) {
  if (front) {
    return (
      <g fill="none" stroke="var(--brand-strong)" strokeWidth={5} strokeLinecap="round">
        <path d="M84,124 C82,138 84,150 88,158" />
        <path d="M116,124 C118,138 116,150 112,158" />
      </g>
    );
  }
  return (
    <g strokeLinejoin="round">
      <rect x={42} y={118} width={48} height={60} rx={12} fill="var(--brand)" stroke={LINE} strokeWidth={2.6} />
      <path d="M42,136 Q66,146 90,136" fill="var(--brand-strong)" stroke={LINE} strokeWidth={2.2} />
      <rect x={52} y={152} width={22} height={14} rx={4} fill="var(--sage)" stroke={LINE} strokeWidth={2} />
      <circle cx={66} cy={140} r={2.4} fill="var(--butter)" />
    </g>
  );
}

function Spark({ x, y, s = 1, color = "var(--butter)" }: { x: number; y: number; s?: number; color?: string }) {
  return <path d={`M${x},${y - 7 * s} Q${x + 1.2 * s},${y - 1.2 * s} ${x + 7 * s},${y} Q${x + 1.2 * s},${y + 1.2 * s} ${x},${y + 7 * s} Q${x - 1.2 * s},${y + 1.2 * s} ${x - 7 * s},${y} Q${x - 1.2 * s},${y - 1.2 * s} ${x},${y - 7 * s} Z`} fill={color} stroke={LINE} strokeWidth={1.4} strokeLinejoin="round" />;
}

function Confetti() {
  const bits: [number, number, string, number][] = [
    [30, 40, "var(--butter)", 20],
    [168, 44, "var(--sage)", -25],
    [40, 70, "var(--dusty)", 40],
    [174, 74, "var(--accent-bright)", 10],
    [52, 24, "var(--accent-bright)", -30],
    [150, 20, "var(--butter)", 35],
  ];
  return (
    <g>
      {bits.map(([x, y, c, r], i) => (
        <rect key={i} x={x} y={y} width={9} height={5} rx={1.5} fill={c} stroke={LINE} strokeWidth={1.2} transform={`rotate(${r} ${x} ${y})`} />
      ))}
      <Spark x={22} y={98} s={0.9} />
      <Spark x={180} y={100} s={0.8} color="var(--sage)" />
    </g>
  );
}

function ThoughtBubble() {
  return (
    <g stroke={LINE} strokeWidth={2} fill="#fffaf0">
      <circle cx={146} cy={58} r={3.5} />
      <circle cx={156} cy={46} r={5.5} />
      <path d="M160,32 C156,18 172,10 182,16 C192,10 204,22 196,32 C204,40 190,50 180,44 C172,52 156,44 160,32 Z" strokeLinejoin="round" />
      <text x={179} y={36} textAnchor="middle" style={{ fontFamily: "var(--font-de)" }} fontSize={15} fill={LINE} stroke="none" fontWeight={600}>
        …
      </text>
    </g>
  );
}

function Question() {
  return (
    <text x={150} y={58} style={{ fontFamily: "var(--font-de)" }} fontSize={34} fontWeight={700} fill="var(--accent-bright)" stroke={LINE} strokeWidth={1.2} transform="rotate(12 150 58)">
      ?
    </text>
  );
}

function Zzz() {
  return (
    <g style={{ fontFamily: "var(--font-de)" }} fill="var(--dusty)" stroke={LINE} strokeWidth={0.8} fontWeight={700}>
      <text x={156} y={70} fontSize={16}>z</text>
      <text x={168} y={52} fontSize={20}>z</text>
      <text x={182} y={32} fontSize={24}>Z</text>
    </g>
  );
}

function PointerArrow() {
  return <path d="M178,140 q12,-6 18,-18 m-8,0 l8,0 l0,8" fill="none" stroke="var(--accent-bright)" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />;
}

export function Wortel({ pose = "welcome", size = 160, className, title }: { pose?: WortelPose; size?: number | string; className?: string; title?: string }) {
  const id = useId().replace(/:/g, "");
  const spec = POSES[pose];
  const label = title ?? `Wortel the fox, ${POSE_LABEL[pose]}`;
  return (
    <svg viewBox="0 0 210 210" width={size} height={size} className={className} role="img" aria-label={label}>
      <defs>
        <filter id={`rough-${id}`} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves={2} seed={7} />
          <feDisplacementMap in="SourceGraphic" scale={1.8} />
        </filter>
      </defs>
      <g filter={`url(#rough-${id})`}>
        {/* ground shadow */}
        <ellipse cx={104} cy={200} rx={62} ry={6} fill={LINE} opacity={0.1} />
        {pose === "backpack" && <Backpack />}
        <Tail curled={pose === "sleeping"} />
        <Body />
        <Feet />
        {pose === "backpack" && <Backpack front />}
        {!spec.armsInFront && (
          <>
            <Limb d={spec.left} />
            {pose !== "thinking" && <Limb d={spec.right} />}
          </>
        )}
        <Head spec={spec} />
        {pose === "thinking" && <Limb d={spec.right} />}
        {spec.armsInFront && (
          <>
            <Limb d={spec.left} />
            <Limb d={spec.right} />
          </>
        )}
        {spec.leftPaw && <Paw at={spec.leftPaw} />}
        {spec.rightPaw && <Paw at={spec.rightPaw} thumb={pose === "encouraging"} />}
        {pose === "reading" && <Book />}
        {pose === "card" && <VocabCard />}
        {pose === "thinking" && <ThoughtBubble />}
        {pose === "celebrating" && <Confetti />}
        {pose === "confused" && <Question />}
        {pose === "sleeping" && <Zzz />}
        {pose === "pointing" && <PointerArrow />}
        {pose === "encouraging" && <Spark x={160} y={96} s={1.1} />}
        {pose === "welcome" && <path d="M172,80 q6,4 6,12 M178,72 q8,6 8,18" fill="none" stroke={LINE} strokeWidth={2} strokeLinecap="round" opacity={0.6} />}
      </g>
    </svg>
  );
}

const POSE_LABEL: Record<WortelPose, string> = {
  welcome: "waving hello",
  reading: "reading a book",
  card: "holding a vocabulary card",
  thinking: "thinking",
  celebrating: "celebrating",
  pointing: "pointing the way",
  confused: "looking puzzled",
  encouraging: "giving a thumbs up",
  backpack: "ready with a backpack",
  sleeping: "taking a nap",
};

/** Wortel's head alone, for the logo and small markers. */
export function WortelMark({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <svg viewBox="42 16 116 114" width={size} height={size} className={className} aria-hidden>
      <Head spec={{ ...POSES.welcome, tilt: 0 }} />
    </svg>
  );
}
