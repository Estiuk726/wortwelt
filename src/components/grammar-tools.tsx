"use client";
import { useState } from "react";
import { Check, X } from "lucide-react";
import { CASE_SENTENCES, CASES, CASE_LABEL, CASE_QUESTION, TABLES, PRONOUN_TABLE } from "@/content/grammar";
import type { Case } from "@/content/types";
import { cx } from "@/lib/client/api";
import { normalize } from "@/lib/answer";
import { Card, Button, Segmented, Select } from "./ui";
import { SpeakButton } from "./german";

export const CASE_CLS: Record<Case, string> = {
  nom: "border-nom/50 bg-nom-soft",
  akk: "border-akk/60 bg-akk-soft",
  dat: "border-dat/60 bg-dat-soft",
  gen: "border-gen/60 bg-gen-soft",
};
const CASE_TEXT: Record<Case, string> = { nom: "text-nom", akk: "text-akk", dat: "text-dat", gen: "text-gen" };
const GENDER_LABEL = { m: "masculine", f: "feminine", n: "neuter", pl: "plural" } as const;

export function CaseVisualizer() {
  const [sid, setSid] = useState(CASE_SENTENCES[0].id);
  const [sel, setSel] = useState<number | null>(0);
  const [quiz, setQuiz] = useState(false);
  const [guesses, setGuesses] = useState<Record<number, Case>>({});
  const s = CASE_SENTENCES.find((x) => x.id === sid)!;
  const tok = sel !== null ? s.tokens[sel] : null;
  const change = (id: string) => (setSid(id), setSel(0), setGuesses({}));

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <Select value={sid} onChange={(e) => change(e.target.value)} aria-label="Example sentence" className="w-auto max-w-full">
          {CASE_SENTENCES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.level} · {c.de}
            </option>
          ))}
        </Select>
        <Segmented label="Mode" value={quiz ? "quiz" : "explore"} onChange={(v) => (setQuiz(v === "quiz"), setGuesses({}), setSel(null))} options={[{ value: "explore", label: "Explore" }, { value: "quiz", label: "Quiz me" }]} />
      </div>

      <Card className="p-5 sm:p-8">
        <div className="flex flex-wrap items-end gap-2">
          {s.tokens.map((t, i) => {
            const show = !quiz || guesses[i] !== undefined;
            return (
              <button
                key={i}
                onClick={() => setSel(i)}
                aria-pressed={sel === i}
                className={cx(
                  "flex flex-col items-center rounded-[3px] border-2 px-3 py-2 transition-shadow",
                  t.case && show ? CASE_CLS[t.case] : "border-line bg-surface",
                  t.role === "verb" && show && "border-brand bg-brand text-brand-ink",
                  sel === i && "ring-2 ring-ink/70 ring-offset-2 ring-offset-surface",
                )}
              >
                <span className="de text-2xl">{t.text}</span>
                <span className={cx("mt-0.5 text-[11px]", t.role === "verb" && show ? "text-brand-ink/80" : "text-muted")}>{show ? (t.case ? CASE_LABEL[t.case] : t.role ?? "") : "?"}</span>
              </button>
            );
          })}
          <SpeakButton text={s.de} className="mb-3 ml-1" />
        </div>
        <p className="mt-3 text-sm text-muted">{s.en}</p>
      </Card>

      {tok && (
        <Card className="p-5">
          {quiz && tok.case && guesses[sel!] === undefined ? (
            <div className="space-y-3">
              <p className="font-medium">
                Which case is “<span className="de">{tok.text}</span>”?
              </p>
              <div className="flex flex-wrap gap-2">
                {CASES.filter((c) => c !== "gen" || s.tokens.some((x) => x.case === "gen")).map((c) => (
                  <Button key={c} variant="secondary" onClick={() => setGuesses((g) => ({ ...g, [sel!]: c }))}>
                    {CASE_LABEL[c]}
                  </Button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              {quiz && tok.case && guesses[sel!] !== undefined && (
                <p className={cx("flex items-center gap-2 font-medium", guesses[sel!] === tok.case ? "text-good" : "text-bad")}>
                  {guesses[sel!] === tok.case ? <Check className="size-4" /> : <X className="size-4" />}
                  {guesses[sel!] === tok.case ? "Right!" : `Not ${CASE_LABEL[guesses[sel!]]} – it's ${CASE_LABEL[tok.case]}.`}
                </p>
              )}
              <p className="de text-xl">{tok.text}</p>
              <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
                {tok.case && (
                  <span>
                    Case: <strong className={CASE_TEXT[tok.case]}>{CASE_LABEL[tok.case]}</strong> <span className="text-muted">({CASE_QUESTION[tok.case]})</span>
                  </span>
                )}
                {tok.role && <span>Role: {tok.role}</span>}
                {tok.gender && <span>Gender: {GENDER_LABEL[tok.gender]}</span>}
              </div>
              {tok.why && <p className="text-[15px] leading-relaxed text-ink-2">{tok.why}</p>}
            </div>
          )}
        </Card>
      )}
      {!tok && <p className="text-sm text-muted">{quiz ? "Click a coloured-out phrase and name its case." : "Click any part of the sentence to see why it has that form."}</p>}

      <div className="grid gap-2 text-sm sm:grid-cols-4">
        {CASES.map((c) => (
          <div key={c} className={cx("rounded-[3px] border-2 px-3 py-2", CASE_CLS[c])}>
            <p className="font-semibold">{CASE_LABEL[c]}</p>
            <p className="text-muted">{CASE_QUESTION[c]}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

type TableKey = keyof typeof TABLES | "pronouns";

export function GrammarTables() {
  const [key, setKey] = useState<TableKey>("definite");
  const [test, setTest] = useState(false);
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
  const reset = () => (setInputs({}), setChecked(false));
  const cell = (id: string, answer: string) => {
    if (!test) return <span className="de text-[17px]">{answer}</span>;
    const v = inputs[id] ?? "";
    const accepted = answer.split(" / ").map((a) => normalize(a.replace(/\s*\(.*\)/, "")).toLowerCase());
    const ok = accepted.includes(normalize(v).toLowerCase());
    return (
      <div>
        <input
          value={v}
          onChange={(e) => setInputs((x) => ({ ...x, [id]: e.target.value }))}
          aria-label={`Form for ${id}`}
          autoCapitalize="off"
          spellCheck={false}
          className={cx("de w-full min-w-16 rounded-md border bg-surface px-2 py-1 text-[16px] focus:border-brand focus:outline-none", checked ? (ok ? "border-good bg-good-soft" : "border-bad bg-bad-soft") : "border-line-strong")}
        />
        {checked && !ok && <span className="de mt-0.5 block text-xs text-good">{answer}</span>}
      </div>
    );
  };
  const total = key === "pronouns" ? PRONOUN_TABLE.length * 2 : 16;
  const correct = Object.entries(inputs).filter(([id, v]) => {
    let ans = "";
    if (key === "pronouns") {
      const [i, c] = id.split(":");
      ans = PRONOUN_TABLE[Number(i)][c as "akk" | "dat"];
    } else {
      const [c, g] = id.split(":");
      ans = TABLES[key].rows[c as Case][g as "m"];
    }
    return ans.split(" / ").map((a) => normalize(a.replace(/\s*\(.*\)/, "")).toLowerCase()).includes(normalize(v).toLowerCase());
  }).length;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <Segmented
          label="Table"
          value={key}
          onChange={(k) => (setKey(k), reset())}
          options={[
            { value: "definite", label: "der/die/das" },
            { value: "indefinite", label: "ein/kein" },
            { value: "possessive", label: "mein" },
            { value: "pronouns", label: "Pronouns" },
          ]}
        />
        <label className="flex items-center gap-2 text-sm text-ink-2">
          <input type="checkbox" checked={test} onChange={(e) => (setTest(e.target.checked), reset())} className="accent-[var(--brand)]" /> Test yourself
        </label>
      </div>
      <Card className="overflow-x-auto">
        {key === "pronouns" ? (
          <table className="w-full min-w-[480px] text-left">
            <thead>
              <tr className="border-b border-line bg-surface-2/60 text-sm text-muted">
                <th className="px-4 py-2 font-medium">Nominativ</th>
                <th className="px-4 py-2 font-medium">Akkusativ</th>
                <th className="px-4 py-2 font-medium">Dativ</th>
                <th className="px-4 py-2 font-medium">English</th>
              </tr>
            </thead>
            <tbody>
              {PRONOUN_TABLE.map((p, i) => (
                <tr key={i} className="border-b border-line last:border-0">
                  <td className="de px-4 py-2 text-[17px] font-medium">{p.nom}</td>
                  <td className="px-4 py-2">{cell(`${i}:akk`, p.akk)}</td>
                  <td className="px-4 py-2">{cell(`${i}:dat`, p.dat)}</td>
                  <td className="px-4 py-2 text-sm text-muted">{p.en}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <table className="w-full min-w-[520px] text-left">
            <thead>
              <tr className="border-b border-line bg-surface-2/60 text-sm">
                <th className="px-4 py-2 font-medium text-muted">Case</th>
                <th className="px-4 py-2 font-medium text-der">masculine</th>
                <th className="px-4 py-2 font-medium text-die">feminine</th>
                <th className="px-4 py-2 font-medium text-das">neuter</th>
                <th className="px-4 py-2 font-medium text-pl">plural</th>
              </tr>
            </thead>
            <tbody>
              {CASES.map((c) => (
                <tr key={c} className="border-b border-line last:border-0">
                  <th scope="row" className="px-4 py-2.5 text-left">
                    <span className={cx("block text-sm font-semibold", CASE_TEXT[c])}>{CASE_LABEL[c]}</span>
                    <span className="text-xs font-normal text-muted">{CASE_QUESTION[c]}</span>
                  </th>
                  {(["m", "f", "n", "pl"] as const).map((g) => (
                    <td key={g} className="px-4 py-2.5">
                      {cell(`${c}:${g}`, TABLES[key].rows[c][g])}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
      {key !== "pronouns" && <p className="text-sm text-muted">{TABLES[key].note}</p>}
      {test && (
        <div className="flex items-center gap-3">
          <Button onClick={() => setChecked(true)}>Check</Button>
          <Button variant="ghost" onClick={reset}>
            Clear
          </Button>
          {checked && (
            <span className="text-sm font-medium">
              {correct} of {total} correct
            </span>
          )}
        </div>
      )}
    </div>
  );
}
